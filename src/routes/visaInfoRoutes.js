const express = require("express");
const router = express.Router();
const { createVisaInfo, getVisaInfo, deleteVisaInfo } = require('../controller/visaController')
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.post("/", protect, (req, res, next) => {
    upload.array("photographs", 10)(req, res, (err) => {
        if (err) {
            // Catches Multer errors (e.g. unexpected field) and Cloudinary errors
            console.error("Upload Error:", err);
            return res.status(400).json({
                success: false,
                message: "File Upload Error: " + err.message,
                detail: err.toString()
            });
        }
        next();
    });
}, createVisaInfo);
router.get("/", getVisaInfo)
router.delete("/:id", protect, deleteVisaInfo);

module.exports = router;