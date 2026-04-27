const express = require('express');
const router = express.Router();
const { createStockOut, getStockOut, updateStockOut, deleteStockOut } = require('../controllers/stockoutController');

const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createStockOut);
router.get('/', protect, getStockOut);
router.put('/:id', protect, updateStockOut);
router.delete('/:id', protect, deleteStockOut);

module.exports = router;
