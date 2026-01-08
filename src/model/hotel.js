const mongoose = require('mongoose');

const hotel= new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Package name is required'],
       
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
    timestamps: true // Automatically adds createdAt and updatedAt
});

module.exports = mongoose.model('Hotel', hotel);