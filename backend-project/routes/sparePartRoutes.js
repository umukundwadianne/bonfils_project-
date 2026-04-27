const express = require('express');
const router = express.Router();
const { createSparePart, getSpareParts } = require('../controllers/sparePartController');

const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createSparePart);
router.get('/', protect, getSpareParts);

module.exports = router;
