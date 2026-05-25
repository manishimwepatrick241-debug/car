// routes/fuelRoutes.js
const express = require('express');
const router = express.Router();
const { getFuelRecords, getFuelById, createFuelRecord, updateFuelRecord, deleteFuelRecord } = require('../controllers/fuelController');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, getFuelRecords);
router.get('/:id', verifyToken, getFuelById);
router.post('/', verifyToken, createFuelRecord);
router.put('/:id', verifyToken, updateFuelRecord);
router.delete('/:id', verifyToken, deleteFuelRecord);

module.exports = router;
