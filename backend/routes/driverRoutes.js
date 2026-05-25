// routes/driverRoutes.js
const express = require('express');
const router = express.Router();
const { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver } = require('../controllers/driverController');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, getDrivers);
router.get('/:id', verifyToken, getDriverById);
router.post('/', verifyToken, createDriver);
router.put('/:id', verifyToken, updateDriver);
router.delete('/:id', verifyToken, deleteDriver);

module.exports = router;
