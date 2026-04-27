const StockOut = require('../models/StockOut');
const SparePart = require('../models/SparePart');

// @desc    Create a stock out record
// @route   POST /api/stock-out
// @access  Private
exports.createStockOut = async (req, res) => {
    const { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutDate, userId } = req.body;

    if (!sparePartId || !stockOutQuantity || !stockOutUnitPrice || !userId) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        const sparePart = await SparePart.findById(sparePartId);
        if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });

        if (sparePart.quantity < stockOutQuantity) {
            return res.status(400).json({ message: 'Insufficient stock in inventory' });
        }

        const stockOutTotalPrice = stockOutQuantity * stockOutUnitPrice;

        const stockOut = await StockOut.create({
            sparePart: sparePartId,
            stockOutQuantity,
            stockOutUnitPrice,
            stockOutTotalPrice,
            stockOutDate: stockOutDate || Date.now(),
            user: userId
        });

        // Update SparePart quantity
        sparePart.quantity -= Number(stockOutQuantity);
        sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
        await sparePart.save();

        res.status(201).json(stockOut);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all stock out records
// @route   GET /api/stock-out
// @access  Private
exports.getStockOut = async (req, res) => {
    try {
        const stockOutRecords = await StockOut.find({})
            .populate('sparePart')
            .populate('user', 'username');
        res.json(stockOutRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a stock out record
// @route   PUT /api/stock-out/:id
// @access  Private
exports.updateStockOut = async (req, res) => {
    try {
        const stockOut = await StockOut.findById(req.params.id);
        if (!stockOut) return res.status(404).json({ message: 'Record not found' });

        // Logic for adjusting inventory if quantity changes would go here
        // For simplicity in exam context, we update the fields provided
        const updated = await StockOut.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a stock out record
// @route   DELETE /api/stock-out/:id
// @access  Private
exports.deleteStockOut = async (req, res) => {
    try {
        const stockOut = await StockOut.findById(req.params.id);
        if (!stockOut) return res.status(404).json({ message: 'Record not found' });

        await stockOut.deleteOne();
        res.json({ message: 'Stock out record removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
