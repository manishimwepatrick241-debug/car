// routes/tripRoutes.js
const express = require('express');
const router = express.Router();
const { getTrips, getTripById, createTrip, updateTrip, deleteTrip } = require('../controllers/tripController');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, getTrips);
router.get('/:id', verifyToken, getTripById);
router.post('/', verifyToken, createTrip);
router.put('/:id', verifyToken, updateTrip);
router.delete('/:id', verifyToken, deleteTrip);

module.exports = router;
