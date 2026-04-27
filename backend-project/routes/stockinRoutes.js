const express = require('express');
const router = express.Router();
const { createStockIn, getStockIn } = require('../controllers/stockinController');

const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createStockIn);
router.get('/', protect, getStockIn);

module.exports = router;
