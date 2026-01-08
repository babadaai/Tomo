const mongoose = require('mongoose');

const trekkingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    duration: {
      type: Number, // days
      required: true
    },
    difficulty: {
      type: String, // Easy / Moderate / Hard
      required: true
    },
    maxAltitude: {
      type: String // e.g. "5,364m"
    },
    price: {
      type: Number,
      required: true
    },
    description: {
      type: String
    },
    highlights: [String],
    included: [String],
    excluded: [String],
    itinerary: [
      {
        day: {
          type: String,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        description: {
          type: String,
          required: true
        }
      }
    ],
    gallery: [String]
  },
  { timestamps: true }
);

module.exports= mongoose.model("Trekking", trekkingSchema);

