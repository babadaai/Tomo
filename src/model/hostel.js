const mongoose = require('mongoose');

const hostel = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Hostel name is required'],

    },
    location: {
        type: String,
        required: [true, 'Location is required'],

    },
    gallery: [{
        type: String
    }],
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    description: {
        type: String,

    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Hostel', hostel);
