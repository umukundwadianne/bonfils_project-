const mongoose = require('mongoose');

const stockInSchema = new mongoose.Schema({
    stockInQuantity: {
        type: Number,
        required: [true, 'Stock in quantity is required']
    },
    stockInDate: {
        type: Date,
        default: Date.now,
        required: [true, 'Stock in date is required']
    },
    sparePart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Spare_Part',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Stock_In', stockInSchema);
