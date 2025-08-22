const pool = require('../config/db');

exports.createStore = async (req, res, next) => {
  try {
    const { name, email, address } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'Name and email required' });
    const ownerId = req.user.id;
    const insert = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES ($1,$2,$3,$4) RETURNING *',
      [name, email, address || null, ownerId]
    );
    res.status(201).json(insert.rows[0]);
  } catch (err) { next(err); }
};

exports.listStores = async (req, res, next) => {
  try {
    const stores = await pool.query('SELECT s.*, COALESCE(AVG(r.rating),0) AS average_rating, COUNT(r.rating_id) AS rating_count FROM stores s LEFT JOIN ratings r ON s.store_id=r.store_id GROUP BY s.store_id ORDER BY s.store_id DESC');
    res.json(stores.rows);
  } catch (err) { next(err); }
};

exports.getStore = async (req, res, next) => {
  try {
    const { id } = req.params;
    const store = await pool.query('SELECT * FROM stores WHERE store_id=$1', [id]);
    if (!store.rows.length) return res.status(404).json({ message: 'Store not found' });
    const ratings = await pool.query('SELECT rating_id, user_id, rating, created_at FROM ratings WHERE store_id=$1', [id]);
    res.json({ ...store.rows[0], ratings: ratings.rows });
  } catch (err) { next(err); }
};
