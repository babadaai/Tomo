const mongoose = require("mongoose")

const visaInfo = new mongoose.Schema({
  countryName: {
    type: String,
    required: true,
    unique: true,
  },
  countryCode: {
    type: String,
    required: true, // ISO code (US, AU, JP)
  },

  processingTime: {
    type: String, // e.g. "7–15 working days"
  },

  validPassport: {
    type: String, // e.g. "Minimum 6 months validity"
  },

  officialVisaApplication: {
    type: String, // online / paper / embassy form
  },

  photographs: {
    type: [String], // size, background, quantity
  },

  documentation: {
    type: String, // general documents
  },

  returnFlightReservation: {
    type: String, // required / optional
  },

  accommodationReservation: {
    type: String, // hotel / invitation letter
  },

  personalBankStatement: {
    type: String, // amount, duration
  },

  travelMedicalInsurance: {
    type: String, // coverage amount
  },

  propertyValuation: {
    type: String, // required / optional
  },

  additionalDocuments: {
    type: String,
  },

  coverLetter: {
    type: String,
  },

  lastUpdated: {
    type: Date,
    default: Date.now,
  },
},
  { timestamps: true },

)
module.exports = mongoose.model("VisaModel", visaInfo)