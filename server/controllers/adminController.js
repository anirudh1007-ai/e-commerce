const pool = require('../config/db');

async function getAllOrders(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT o.*, u.name AS user_name, u.email AS user_email
       FROM orders o JOIN users u ON u.id = o.user_id
       ORDER BY o.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

async function updateOrderStatus(req, res, next) {
  try {
    const allowed = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
    const [result] = await pool.query('UPDATE orders SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Order not found' });
    res.json({ id: Number(req.params.id), status: req.body.status });
  } catch (error) {
    next(error);
  }
}

async function getStats(req, res, next) {
  try {
    const [[sales]] = await pool.query('SELECT COALESCE(SUM(total_amount), 0) AS revenue, COUNT(*) AS orders FROM orders');
    const [[users]] = await pool.query('SELECT COUNT(*) AS users FROM users');
    const [[products]] = await pool.query('SELECT COUNT(*) AS products FROM products');
    const [recentOrders] = await pool.query(
      `SELECT o.*, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.created_at DESC LIMIT 5`
    );
    res.json({ ...sales, ...users, ...products, recentOrders });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllOrders, updateOrderStatus, getStats };

