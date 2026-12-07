
const express = require('express');
const Product = require('../models/product');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.search) {
      filter.name = {
        $regex: req.query.search,
        $options: 'i'
      };
    }

    const products = await Product.find(filter);
    res.json(products);

  } catch (err) {
    console.error('Products Error:', err);
    res.status(500).json({
      message: 'Could not load products'
    });
  }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);

  } catch (err) {
    console.error('Product Details Error:', err);
    res.status(404).json({
      message: 'Product not found'
    });
  }
});

module.exports = router;
