const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    default: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['Groceries', 'Dairy', 'Snacks', 'Beverages', 'Household', 'Others']
  },
  lowStockLimit: {
    type: Number,
    default: 5
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);