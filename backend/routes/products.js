const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET ALL PRODUCTS - Show all products in shop
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET LOW STOCK PRODUCTS - Alert for shop owner
router.get('/low-stock', async (req, res) => {
  try {
    const products = await Product.find();
    const lowStock = products.filter(p => p.quantity <= p.lowStockLimit);
    res.json(lowStock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD NEW PRODUCT
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE PRODUCT - e.g. quantity change after sale
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// UPDATE PRODUCT - EDIT
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// DELETE PRODUCT
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product Deleted - StockWise' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;