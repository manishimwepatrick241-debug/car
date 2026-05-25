// controllers/driverController.js
// Handles all driver CRUD operations

const db = require('../config/db');

// GET all drivers (with optional search)
const getDrivers = async (req, res) => {
  const search = req.query.search || '';
  try {
    const [drivers] = await db.query(
      `SELECT * FROM drivers 
       WHERE full_name LIKE ? OR telephone LIKE ? OR license_number LIKE ?
       ORDER BY created_at DESC`,
      [`%${search}%`, `%${search}%`, `%${search}%`]
    );
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching drivers.', error: error.message });
  }
};

// GET single driver by ID
const getDriverById = async (req, res) => {
  try {
    const [drivers] = await db.query('SELECT * FROM drivers WHERE id = ?', [req.params.id]);
    if (drivers.length === 0) return res.status(404).json({ message: 'Driver not found.' });
    res.json(drivers[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching driver.', error: error.message });
  }
};

// POST create a new driver
const createDriver = async (req, res) => {
  const { full_name, telephone, license_number, address } = req.body;
  if (!full_name || !telephone || !license_number) {
    return res.status(400).json({ message: 'Full name, telephone, and license number are required.' });
  }
  try {
    const [result] = await db.query(
      'INSERT INTO drivers (full_name, telephone, license_number, address) VALUES (?, ?, ?, ?)',
      [full_name, telephone, license_number, address || null]
    );
    res.status(201).json({ message: 'Driver created.', id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'License number already exists.' });
    }
    res.status(500).json({ message: 'Error creating driver.', error: error.message });
  }
};

// PUT update a driver
const updateDriver = async (req, res) => {
  const { full_name, telephone, license_number, address } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE drivers SET full_name=?, telephone=?, license_number=?, address=? WHERE id=?',
      [full_name, telephone, license_number, address || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Driver not found.' });
    res.json({ message: 'Driver updated.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating driver.', error: error.message });
  }
};

// DELETE a driver
const deleteDriver = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM drivers WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Driver not found.' });
    res.json({ message: 'Driver deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting driver.', error: error.message });
  }
};

module.exports = { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver };
