const VisaInfo = require("../model/visaModel")

const createVisaInfo = async (req, res) => {
    try {
        console.log("ENTERED createVisaInfo");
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

        const {
            countryName,
            countryCode,
            processingTime,
            validPassport,
            officialVisaApplication,
            documentation,
            returnFlightReservation,
            accommodationReservation,
            personalBankStatement,
            travelMedicalInsurance,
            propertyValuation,
            additionalDocuments,
            coverLetter
        } = req.body;

        if (!countryName) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'countryName' is mandatory",
                receivedBody: req.body
            });
        }

        // Check for duplicate
        const existingVisa = await VisaInfo.findOne({ countryName: countryName });
        if (existingVisa) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: Visa information for this country already exists."
            });
        }

        const galleryUrls = req.files ? req.files.map(file => file.path) : [];

        const newVisaInfo = await VisaInfo.create({
            countryName,
            countryCode,
            processingTime,
            validPassport,
            officialVisaApplication,
            photographs: galleryUrls,
            documentation,
            returnFlightReservation,
            accommodationReservation,
            personalBankStatement,
            travelMedicalInsurance,
            propertyValuation,
            additionalDocuments,
            coverLetter
        });

        res.status(201).json({
            success: true,
            data: newVisaInfo
        });

    } catch (err) {
        console.error("Database error", err.message);
        res.status(400).json({ success: false, message: err.toString() });
    }
};
const getVisaInfo = async (req, res) => {
    try {
        const visaList = await VisaInfo.find().sort({ createdAt: -1 });
        res.status(200).json(visaList);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteVisaInfo = async (req, res) => {
    try {
        const deletedVisa = await VisaInfo.findByIdAndDelete(req.params.id);
        if (!deletedVisa) {
            return res.status(404).json({ message: "Visa information not found" });
        }
        res.status(200).json({ message: "Visa information deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createVisaInfo, getVisaInfo, deleteVisaInfo }