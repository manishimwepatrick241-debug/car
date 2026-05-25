// controllers/dashboardController.js
// Returns summary counts for the dashboard cards

const db = require('../config/db');

const getDashboardStats = async (req, res) => {
  try {
    // Run all 4 count queries at the same time using Promise.all (faster)
    const [[vehicles], [drivers], [trips], [fuel]] = await Promise.all([
      db.query('SELECT COUNT(*) AS total FROM vehicles'),
      db.query('SELECT COUNT(*) AS total FROM drivers'),
      db.query('SELECT COUNT(*) AS total FROM trips'),
      db.query('SELECT COUNT(*) AS total FROM fuel_records'),
    ]);

    res.json({
      totalVehicles: vehicles[0].total,
      totalDrivers: drivers[0].total,
      totalTrips: trips[0].total,
      totalFuelRecords: fuel[0].total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard stats.', error: error.message });
  }
};

module.exports = { getDashboardStats };
