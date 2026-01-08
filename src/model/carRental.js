const mongoose=require("mongoose")

const carRentalSchema = new mongoose.Schema(
  {
    carName: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    modelYear: {
      type: Number,
      required: true
    },
    transmission: {
      type: String, // Manual / Automatic
      required: true
    },
    fuelType: {
      type: String, // Petrol / Diesel / Electric
      required: true
    },
    seats: {
      type: Number,
      required: true
    },
    price: {
      perDay: {
        type: Number,
        required: true
      },
      perWeek: {
        type: Number,
        required: true
      }
    }
  },
  { timestamps: true }
);

module.exports= mongoose.model("CarRental", carRentalSchema);
