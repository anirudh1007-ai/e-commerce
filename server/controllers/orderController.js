const { z } = require('zod');
const pool = require('../config/db');

const orderSchema = z.object({
  shipping_address: z.string().min(10),
  items: z.array(z.object({
    product_id: z.number().int(),
    quantity: z.number().int().positive(),
  })).min(1),
});

async function createOrder(req, res, next) {
  const connection = await pool.getConnection();
  try {
    const data = orderSchema.parse(req.body);
    await connection.beginTransaction();

    const ids = data.items.map((item) => item.product_id);
    const [products] = await connection.query(`SELECT * FROM products WHERE id IN (${ids.map(() => '?').join(',')}) FOR UPDATE`, ids);
    const byId = new Map(products.map((product) => [product.id, product]));
    let total = 0;

    for (const item of data.items) {
      const product = byId.get(item.product_id);
      if (!product) throw new Error(`Product ${item.product_id} not found`);
      if (product.stock < item.quantity) throw new Error(`${product.name} is out of stock`);
      total += Number(product.price) * item.quantity;
    }

    const [orderResult] = await connection.query(
      'INSERT INTO orders (user_id, total_amount, shipping_address) VALUES (?, ?, ?)',
      [req.user.id, total, data.shipping_address]
    );
    const orderId = orderResult.insertId;

    for (const item of data.items) {
      const product = byId.get(item.product_id);
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, product.price]
      );
      await connection.query('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);
    }

    await connection.commit();
    res.status(201).json({ id: orderId, total_amount: total, status: 'pending' });
  } catch (error) {
    await connection.rollback();
    if (error.name === 'ZodError') return res.status(400).json({ message: error.errors[0].message });
    next(error);
  } finally {
    connection.release();
  }
}

async function getMyOrders(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

async function getOrder(req, res, next) {
  try {
    const [orders] = await pool.query('SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!orders.length) return res.status(404).json({ message: 'Order not found' });
    const [items] = await pool.query(
      `SELECT oi.*, p.name, p.image_url FROM order_items oi
       JOIN products p ON p.id = oi.product_id WHERE oi.order_id = ?`,
      [req.params.id]
    );
    res.json({ ...orders[0], items });
  } catch (error) {
    next(error);
  }
}

module.exports = { createOrder, getMyOrders, getOrder };

