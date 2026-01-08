const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    title: { type: String, required: true },
    duration: { type: Number, required: true },
    description: { type: String },
    included: [String],
    excluded: [String],
    highlights: [String],
    price: { type: Number },
    itinerary: [{
        day: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true }
    }],
    gallery: [String],
    destination: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination'
    },
}, { timestamps: true });

module.exports = mongoose.model("Package", packageSchema);