const express = require('express');
const router = express.Router();
const { getStockStatus, getStockOutReport } = require('../controllers/reportController');

const { protect } = require('../middleware/authMiddleware');

router.get('/status', protect, getStockStatus);
router.get('/stockout', protect, getStockOutReport);

module.exports = router;
