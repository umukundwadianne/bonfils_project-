const mongoose = require('mongoose');

const sparePartSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Spare part name is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required']
    },
    quantity: {
        type: Number,
        default: 0
    },
    unitPrice: {
        type: Number,
        required: [true, 'Unit price is required']
    },
    totalPrice: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('Spare_Part', sparePartSchema);
