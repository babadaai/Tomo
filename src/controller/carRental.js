const CarRental =require( "../model/carRental.js");

const createCarRental = async (req, res) => {
  try {
    const {
      carName,
      brand,
      modelYear,
      transmission,
      fuelType,
      seats,
      price
    } = req.body;

   if (
  !carName ||
  !brand ||
  modelYear === undefined ||
  !transmission ||
  !fuelType ||
  seats === undefined ||
  price?.perDay === undefined ||
  price?.perWeek === undefined
) {
  return res.status(400).json({
    success: false,
    message: "All required car rental fields must be provided"
  });
}
const newCar = await CarRental.create({
  carName,
  brand,
  modelYear: Number(modelYear),
  transmission,
  fuelType,
  seats: Number(seats),
  price: {
    perDay: Number(price.perDay),
    perWeek: Number(price.perWeek)
  }
});

    res.status(201).json({
      success: true,
      data: newCar
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
const getCar = async (req, res) => {
    try {
        const carRental = await CarRental.find().sort({ createdAt: -1 });
        res.status(200).json(carRental);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const deleteCar = async (req, res) => {
    try {
        const deletedCar = await CarRental.findByIdAndDelete(req.params.id);
        if (!deletedCar) return res.status(404).json({ message: "Car not found" });
        res.status(200).json({ message: "Car detail deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
module.exports={createCarRental, getCar, deleteCar}
