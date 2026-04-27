const StockIn = require('../models/StockIn');
const SparePart = require('../models/SparePart');

// @desc    Add stock in
// @route   POST /api/stock-in
// @access  Private
exports.createStockIn = async (req, res) => {
    const { sparePartId, stockInQuantity, stockInDate } = req.body;

    if (!sparePartId || !stockInQuantity) {
        return res.status(400).json({ message: 'Please provide spare part and quantity' });
    }

    try {
        const sparePart = await SparePart.findById(sparePartId);
        if (!sparePart) {
            return res.status(404).json({ message: 'Spare part not found' });
        }

        const stockIn = await StockIn.create({
            sparePart: sparePartId,
            stockInQuantity,
            stockInDate: stockInDate || Date.now()
        });

        // Update SparePart quantity (Optional but good practice)
        sparePart.quantity += Number(stockInQuantity);
        sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
        await sparePart.save();

        res.status(201).json(stockIn);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all stock in (useful for reports)
// @route   GET /api/stock-in
// @access  Private
exports.getStockIn = async (req, res) => {
    try {
        const stockInRecords = await StockIn.find({}).populate('sparePart');
        res.json(stockInRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
