const SparePart = require('../models/SparePart');
const StockIn = require('../models/StockIn');
const StockOut = require('../models/StockOut');

// @desc    Get Daily Stock Status
// @route   GET /api/reports/status
exports.getStockStatus = async (req, res) => {
    try {
        const spareParts = await SparePart.find({});
        
        const report = await Promise.all(spareParts.map(async (part) => {
            const stockInEntries = await StockIn.find({ sparePart: part._id });
            const stockOutEntries = await StockOut.find({ sparePart: part._id });

            const totalIn = stockInEntries.reduce((sum, entry) => sum + entry.stockInQuantity, 0);
            const totalOut = stockOutEntries.reduce((sum, entry) => sum + entry.stockOutQuantity, 0);

            return {
                name: part.name,
                totalIn,
                totalOut,
                remaining: totalIn - totalOut
            };
        }));

        res.json(report);
    } catch (error) {
        console.error('Report Error (Status):', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Daily Stock Out Report
// @route   GET /api/reports/stock-out
exports.getStockOutReport = async (req, res) => {
    try {
        const stockOuts = await StockOut.find({}).populate('sparePart').sort({ stockOutDate: -1 });
        res.json(stockOuts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
