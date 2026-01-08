const Package = require("../model/package");

const createPackage = async (req, res) => {
    try {
        // --- DEBUGGING LOGS ---
        console.log("HEADERS Content-Type:", req.headers['content-type']);
        console.log("RAW BODY:", req.body);
        console.log("RAW FILES:", req.files);
        // -----------------------

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Server received an empty body. Ensure you are sending 'multipart/form-data' correctly.",
                receivedBody: req.body
            });
        }

        const { title, duration, description } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'title' is required.",
                receivedBody: req.body
            });
        }

        // Check for duplicate package
        const existingPackage = await Package.findOne({ title: title });
        if (existingPackage) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: A package with this title already exists.",
                receivedBody: { title: title }
            });
        }

        if (!duration) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'duration' is required.",
                receivedBody: req.body
            });
        }

        const parsedDuration = parseInt(duration);
        if (isNaN(parsedDuration)) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'duration' must be a number (e.g., 5). Received: " + duration,
                receivedBody: req.body
            });
        }

        const galleryUrls = req.files ? req.files.map(file => file.path) : [];

        const newPackage = await Package.create({
            title: title,
            duration: parsedDuration,
            description,
            included: req.body.included ? JSON.parse(req.body.included) : [],
            excluded: req.body.excluded ? JSON.parse(req.body.excluded) : [],
            highlights: req.body.highlights ? JSON.parse(req.body.highlights) : [],
            itinerary: req.body.itinerary ? JSON.parse(req.body.itinerary) : [],
            gallery: galleryUrls
        });

        res.status(201).json(newPackage);
    } catch (err) {
        console.error("Database Error:", err.message);
        res.status(400).json({ success: false, message: err.message });
    }
};

const getAllPackages = async (req, res) => {
    try {
        const packages = await Package.find().sort({ createdAt: -1 });
        res.status(200).json(packages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deletePackage = async (req, res) => {
    try {
        const deletedPackage = await Package.findByIdAndDelete(req.params.id);
        if (!deletedPackage) return res.status(404).json({ message: "Package not found" });
        res.status(200).json({ message: "Package deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createPackage, getAllPackages, deletePackage };