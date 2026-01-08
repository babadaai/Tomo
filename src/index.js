require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
connectDB();

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes.js'));
app.use('/api/v1/packages', require('./routes/packageRoutes.js'));
app.use('/api/v1/hotel', require('./routes/hotelRoutes.js'))
app.use('/api/v1/visa', require("./routes/visaInfoRoutes.js"))
app.use('/api/v1/trek', require("./routes/trekkingRoutes.js"))
app.use('/api/v1/car-rent', require("./routes/carRentalRoutes.js"))
app.use('/api/v1/rafting', require('./routes/raftingRoutes.js'));
app.use('/api/v1/hostel', require('./routes/hostelRoutes.js'));



const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}`));