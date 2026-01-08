const express = require("express");
const { createCarRental, getCar, deleteCar } = require("../controller/carRental.js");

const router = express.Router();

router.get('/', getCar)
router.post("/", createCarRental);
router.delete("/:id", deleteCar);

module.exports = router;
