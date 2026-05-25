// controllers/vehicleController.js
// Handles all vehicle CRUD operations

const db = require('../config/db');

// GET all vehicles (with optional search)
const getVehicles = async (req, res) => {
  const search = req.query.search || '';
  try {
    const [vehicles] = await db.query(
      `SELECT * FROM vehicles 
       WHERE plate_number LIKE ? OR model LIKE ? OR status LIKE ?
       ORDER BY created_at DESC`,
      [`%${search}%`, `%${search}%`, `%${search}%`]
    );
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching vehicles.', error: error.message });
  }
};

// GET single vehicle by ID
const getVehicleById = async (req, res) => {
  try {
    const [vehicles] = await db.query('SELECT * FROM vehicles WHERE id = ?', [req.params.id]);
    if (vehicles.length === 0) return res.status(404).json({ message: 'Vehicle not found.' });
    res.json(vehicles[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching vehicle.', error: error.message });
  }
};

// POST create a new vehicle
const createVehicle = async (req, res) => {
  const { plate_number, model, status, purchase_date } = req.body;
  if (!plate_number || !model) {
    return res.status(400).json({ message: 'Plate number and model are required.' });
  }
  try {
    const [result] = await db.query(
      'INSERT INTO vehicles (plate_number, model, status, purchase_date) VALUES (?, ?, ?, ?)',
      [plate_number, model, status || 'active', purchase_date || null]
    );
    res.status(201).json({ message: 'Vehicle created.', id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Plate number already exists.' });
    }
    res.status(500).json({ message: 'Error creating vehicle.', error: error.message });
  }
};

// PUT update a vehicle
const updateVehicle = async (req, res) => {
  const { plate_number, model, status, purchase_date } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE vehicles SET plate_number=?, model=?, status=?, purchase_date=? WHERE id=?',
      [plate_number, model, status, purchase_date || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Vehicle not found.' });
    res.json({ message: 'Vehicle updated.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating vehicle.', error: error.message });
  }
};

// DELETE a vehicle
const deleteVehicle = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM vehicles WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Vehicle not found.' });
    res.json({ message: 'Vehicle deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting vehicle.', error: error.message });
  }
};

module.exports = { getVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle };
