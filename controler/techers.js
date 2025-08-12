// controllers/transportController.js
const pool = require('../config/db');

// Create transport
exports.createtechers= async (req, res) => {
  try {
    const { Subject,salary,age} = req.body;
    const [result] = await pool.query(
      'INSERT INTO transports ( Subject,salary,age ) VALUES (?, ?, ?)', 
      [  Subject,salary,age]
    );
    res.json({ message: 'Transport created successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all transports
exports.getAllTransports = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM techers');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single techers
exports.getTransportById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM techers WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Transport not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update transport
exports.updatetechers = async (req, res) => {
  try {
    const {   Subject,salary,age } = req.body;
    await pool.query(
      'UPDATE techers SET  Subject=?,salary=?,age=?, WHERE id=?',
      [  Subject,salary,age]
    );
    res.json({ message: 'Techers updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete techers
exports.deleteTechers = async (req, res) => {
  try {
    await pool.query('DELETE FROM techers WHERE id=?', [req.params.id]);
    res.json({ message: 'Techers deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
