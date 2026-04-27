const mongoose = require('mongoose');

const stockOutSchema = new mongoose.Schema({
    stockOutQuantity: {
        type: Number,
        required: [true, 'Stock out quantity is required']
    },
    stockOutUnitPrice: {
        type: Number,
        required: [true, 'Stock out unit price is required']
    },
    stockOutTotalPrice: {
        type: Number,
        required: true
    },
    stockOutDate: {
        type: Date,
        default: Date.now,
        required: [true, 'Stock out date is required']
    },
    sparePart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Spare_Part',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Stock_Out', stockOutSchema);
