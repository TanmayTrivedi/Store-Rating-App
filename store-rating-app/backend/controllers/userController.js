const pool = require('../config/db');

exports.getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await pool.query('SELECT user_id, name, email, address, role, created_at FROM users WHERE user_id=$1', [userId]);
    res.json(result.rows[0]);
  } catch (err) { next(err); }
};

exports.listUsers = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT user_id, name, email, role, created_at FROM users ORDER BY user_id DESC');
    res.json(result.rows);
  } catch (err) { next(err); }
};
