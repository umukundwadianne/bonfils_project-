const SparePart = require('../models/SparePart');

// @desc    Create a spare part
// @route   POST /api/spare-parts
// @access  Private (or Public for simplify exam)
exports.createSparePart = async (req, res) => {
    const { name, category, quantity, unitPrice } = req.body;

    if (!name || !category || !unitPrice) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        const totalPrice = (quantity || 0) * unitPrice;
        const sparePart = await SparePart.create({
            name,
            category,
            quantity: quantity || 0,
            unitPrice,
            totalPrice
        });

        res.status(201).json(sparePart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all spare parts
// @route   GET /api/spare-parts
// @access  Private
exports.getSpareParts = async (req, res) => {
    try {
        const spareParts = await SparePart.find({});
        res.json(spareParts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
