const express = require("express");
const router = express.Router();
const { createRafting, getRafting, deleteRafting } = require('../controller/rafting');
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.post("/", protect, upload.array("gallery", 10), createRafting);
router.get('/', getRafting)
router.delete("/:id", protect, deleteRafting);

module.exports = router;
