const Hostel = require("../model/hostel");

const createHostel = async (req, res) => {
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

        // Check for duplicate hostel
        const existingHostel = await Hostel.findOne({ name: name });
        if (existingHostel) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: A hostel with this name already exists."
            });
        }


        const newHostel = await Hostel.create({
            name,
            location,
            price: Number(price),
            description,
            gallery: galleryUrls
        });

        res.status(201).json({
            success: true,
            data: newHostel
        });

    } catch (err) {
        console.error("Hostel Creation Error:", err.message);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
const getHostel = async (req, res) => {
    try {
        const hostel = await Hostel.find().sort({ createdAt: -1 });
        res.status(200).json(hostel);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteHostel = async (req, res) => {
    try {
        const deletedHostel = await Hostel.findByIdAndDelete(req.params.id);
        if (!deletedHostel) {
            return res.status(404).json({ message: "Hostel not found" });
        }
        res.status(200).json({ message: "Hostel deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createHostel, getHostel, deleteHostel };
