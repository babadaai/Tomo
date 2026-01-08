const Trekking = require("../model/trekking.js")

const createTrekking = async (req, res) => {
  try {
    const {
      title,
      duration,
      difficulty,
      maxAltitude,
      price,
      description,
      highlights,
      included,
      excluded,
      itinerary
    } = req.body;

    if (!title || !duration || !difficulty || !price) {
      return res.status(400).json({
        success: false,
        message: "Title, duration, difficulty, and price are required"
      });
    }

    const galleryUrls = req.files
      ? req.files.map(file => file.path)
      : [];

    const newTrekking = await Trekking.create({
      title,
      duration,
      difficulty,
      maxAltitude,
      price,
      description,
      highlights,
      included,
      excluded,
      itinerary,
      gallery: galleryUrls
    });

    res.status(201).json({
      success: true,
      data: newTrekking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
const getTrekking = async (req, res) => {
  try {
    const trekking = await Trekking.find().sort({ createdAt: -1 });
    res.status(200).json(trekking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const deleteTrekking = async (req, res) => {
  try {
    const deletedTrekking = await Trekking.findByIdAndDelete(req.params.id);
    if (!deletedTrekking) {
      return res.status(404).json({ message: "Trekking package not found" });
    }
    res.status(200).json({ message: "Trekking package deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createTrekking, getTrekking, deleteTrekking }
