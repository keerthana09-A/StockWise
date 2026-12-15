const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route - to check if backend is working
app.get('/', (req, res) => {
  res.send('StockWise Backend is Running!');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected - StockWise'))
  .catch((err) => console.log('MongoDB Error:', err));

// Product Routes - we will create this next
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`StockWise Server running on port ${PORT}`);
});