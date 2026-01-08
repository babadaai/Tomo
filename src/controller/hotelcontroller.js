const Hotel = require("../model/hotel");

const createHotel = async (req, res) => {
    try {

        const { name, location, price, description } = req.body;


        const galleryUrls = req.files ? req.files.map(file => file.path) : [];


        const missingFields = [];
        if (!name) missingFields.push('name');
        if (!location) missingFields.push('location');
        if (price === undefined || price === null) missingFields.push('price');

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        // Check for duplicate hotel
        const existingHotel = await Hotel.findOne({ name: name });
        if (existingHotel) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: A hotel with this name already exists."
            });
        }


        const newHotel = await Hotel.create({
            name,
            location,
            price: Number(price),
            description,
            gallery: galleryUrls
        });

        res.status(201).json({
            success: true,
            data: newHotel
        });

    } catch (err) {
        console.error("Hotel Creation Error:", err.message);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
const getHotel = async (req, res) => {
    try {
        const hotel = await Hotel.find().sort({ createdAt: -1 });
        res.status(200).json(hotel);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteHotel = async (req, res) => {
    try {
        const deletedHotel = await Hotel.findByIdAndDelete(req.params.id);
        if (!deletedHotel) {
            return res.status(404).json({ message: "Hotel not found" });
        }
        res.status(200).json({ message: "Hotel deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createHotel, getHotel, deleteHotel };