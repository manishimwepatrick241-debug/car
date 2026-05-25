// routes/vehicleRoutes.js
const express = require('express');
const router = express.Router();
const { getVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle } = require('../controllers/vehicleController');
const { verifyToken } = require('../middleware/auth');

// All vehicle routes require a valid token
router.get('/', verifyToken, getVehicles);
router.get('/:id', verifyToken, getVehicleById);
router.post('/', verifyToken, createVehicle);
router.put('/:id', verifyToken, updateVehicle);
router.delete('/:id', verifyToken, deleteVehicle);

module.exports = router;
