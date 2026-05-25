// controllers/fuelController.js
// Handles all fuel record CRUD operations

const db = require('../config/db');

// GET all fuel records (joins vehicle info)
const getFuelRecords = async (req, res) => {
  try {
    const [records] = await db.query(
      `SELECT f.*, v.plate_number, v.model
       FROM fuel_records f
       JOIN vehicles v ON f.vehicle_id = v.id
       ORDER BY f.date DESC`
    );
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching fuel records.', error: error.message });
  }
};

// GET single fuel record by ID
const getFuelById = async (req, res) => {
  try {
    const [records] = await db.query(
      `SELECT f.*, v.plate_number, v.model
       FROM fuel_records f
       JOIN vehicles v ON f.vehicle_id = v.id
       WHERE f.id = ?`,
      [req.params.id]
    );
    if (records.length === 0) return res.status(404).json({ message: 'Fuel record not found.' });
    res.json(records[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching fuel record.', error: error.message });
  }
};

// POST create a new fuel record
const createFuelRecord = async (req, res) => {
  const { vehicle_id, amount, cost, date } = req.body;
  if (!vehicle_id || !amount || !cost || !date) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  try {
    const [result] = await db.query(
      'INSERT INTO fuel_records (vehicle_id, amount, cost, date) VALUES (?, ?, ?, ?)',
      [vehicle_id, amount, cost, date]
    );
    res.status(201).json({ message: 'Fuel record created.', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error creating fuel record.', error: error.message });
  }
};

// PUT update a fuel record
const updateFuelRecord = async (req, res) => {
  const { vehicle_id, amount, cost, date } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE fuel_records SET vehicle_id=?, amount=?, cost=?, date=? WHERE id=?',
      [vehicle_id, amount, cost, date, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Fuel record not found.' });
    res.json({ message: 'Fuel record updated.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating fuel record.', error: error.message });
  }
};

// DELETE a fuel record
const deleteFuelRecord = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM fuel_records WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Fuel record not found.' });
    res.json({ message: 'Fuel record deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting fuel record.', error: error.message });
  }
};

module.exports = { getFuelRecords, getFuelById, createFuelRecord, updateFuelRecord, deleteFuelRecord };
