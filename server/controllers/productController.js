const { z } = require('zod');
const pool = require('../config/db');

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional().default(''),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0),
  image_url: z.string().optional().default(''),
  category_id: z.coerce.number().int().nullable().optional(),
});

async function getProducts(req, res, next) {
  try {
    const { category, search, sort = 'newest', page = 1, limit = 12 } = req.query;
    const clauses = [];
    const params = [];

    if (category) {
      clauses.push('c.name = ?');
      params.push(category);
    }
    if (search) {
      clauses.push('(p.name LIKE ? OR p.description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const orderBy = {
      price_asc: 'p.price ASC',
      price_desc: 'p.price DESC',
      newest: 'p.created_at DESC',
    }[sort] || 'p.created_at DESC';
    const offset = (Number(page) - 1) * Number(limit);

    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       ${where}
       ORDER BY ${orderBy}
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), offset]
    );
    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM products p LEFT JOIN categories c ON c.id = p.category_id ${where}`,
      params
    );
    res.json({ products: rows, total: countRows[0].total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
}

async function getProduct(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name FROM products p
       LEFT JOIN categories c ON c.id = p.category_id WHERE p.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
}

async function getCategories(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    const data = productSchema.parse(req.body);
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : data.image_url;
    const [result] = await pool.query(
      'INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)',
      [data.name, data.description, data.price, data.stock, imageUrl, data.category_id || null]
    );
    res.status(201).json({ id: result.insertId, ...data, image_url: imageUrl });
  } catch (error) {
    if (error.name === 'ZodError') return res.status(400).json({ message: error.errors[0].message });
    next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    const data = productSchema.parse(req.body);
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : data.image_url;
    const [result] = await pool.query(
      'UPDATE products SET name=?, description=?, price=?, stock=?, image_url=?, category_id=? WHERE id=?',
      [data.name, data.description, data.price, data.stock, imageUrl, data.category_id || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    res.json({ id: Number(req.params.id), ...data, image_url: imageUrl });
  } catch (error) {
    if (error.name === 'ZodError') return res.status(400).json({ message: error.errors[0].message });
    next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getProducts, getProduct, getCategories, createProduct, updateProduct, deleteProduct };

