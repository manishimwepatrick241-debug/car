// controllers/tripController.js
// Handles all trip CRUD operations

const db = require('../config/db');

// GET all trips (joins vehicle and driver names)
const getTrips = async (req, res) => {
  try {
    const [trips] = await db.query(
      `SELECT t.*, v.plate_number, v.model, d.full_name AS driver_name
       FROM trips t
       JOIN vehicles v ON t.vehicle_id = v.id
       JOIN drivers d ON t.driver_id = d.id
       ORDER BY t.created_at DESC`
    );
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trips.', error: error.message });
  }
};

// GET single trip by ID
const getTripById = async (req, res) => {
  try {
    const [trips] = await db.query(
      `SELECT t.*, v.plate_number, v.model, d.full_name AS driver_name
       FROM trips t
       JOIN vehicles v ON t.vehicle_id = v.id
       JOIN drivers d ON t.driver_id = d.id
       WHERE t.id = ?`,
      [req.params.id]
    );
    if (trips.length === 0) return res.status(404).json({ message: 'Trip not found.' });
    res.json(trips[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trip.', error: error.message });
  }
};

// POST create a new trip
const createTrip = async (req, res) => {
  const { vehicle_id, driver_id, destination, distance, departure_date, return_date, status } = req.body;
  if (!vehicle_id || !driver_id || !destination || !departure_date) {
    return res.status(400).json({ message: 'Vehicle, driver, destination, and departure date are required.' });
  }
  try {
    const [result] = await db.query(
      'INSERT INTO trips (vehicle_id, driver_id, destination, distance, departure_date, return_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [vehicle_id, driver_id, destination, distance || null, departure_date, return_date || null, status || 'scheduled']
    );
    res.status(201).json({ message: 'Trip created.', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error creating trip.', error: error.message });
  }
};

// PUT update a trip
const updateTrip = async (req, res) => {
  const { vehicle_id, driver_id, destination, distance, departure_date, return_date, status } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE trips SET vehicle_id=?, driver_id=?, destination=?, distance=?, departure_date=?, return_date=?, status=? WHERE id=?',
      [vehicle_id, driver_id, destination, distance || null, departure_date, return_date || null, status, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Trip not found.' });
    res.json({ message: 'Trip updated.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating trip.', error: error.message });
  }
};

// DELETE a trip
const deleteTrip = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM trips WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Trip not found.' });
    res.json({ message: 'Trip deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting trip.', error: error.message });
  }
};

module.exports = { getTrips, getTripById, createTrip, updateTrip, deleteTrip };
