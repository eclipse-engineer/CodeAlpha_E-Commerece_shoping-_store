const express = require('express');
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    if (!address) {
      return res.status(400).json({ message: 'Address is required' });
    }

    // price database se lete hain, browser ke price pe bharosa nahi
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({ message: 'A product in your cart no longer exists' });
      }
      if (product.stock < item.qty) {
        return res.status(400).json({ message: `Only ${product.stock} left of ${product.name}` });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        qty: item.qty,
      });
      total += product.price * item.qty;

      product.stock -= item.qty;
      await product.save();
    }

    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      total,
      address,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Could not place order' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Could not load orders' });
  }
});

module.exports = router;