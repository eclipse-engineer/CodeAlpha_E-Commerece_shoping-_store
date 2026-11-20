require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  { name: 'Wireless Headphones', price: 1999, category: 'Electronics', stock: 15, image: 'https://picsum.photos/seed/headphones/400/300', description: 'Bluetooth headphones with deep bass and up to 20 hours of battery life.' },
  { name: 'Smart Watch', price: 2999, category: 'Electronics', stock: 10, image: 'https://picsum.photos/seed/watch/400/300', description: 'Tracks steps, heart rate and sleep. Shows notifications from your phone.' },
  { name: 'Backpack', price: 1299, category: 'Fashion', stock: 25, image: 'https://picsum.photos/seed/backpack/400/300', description: 'Water resistant backpack with a padded laptop pocket. Good for college.' },
  { name: 'Running Shoes', price: 2499, category: 'Fashion', stock: 20, image: 'https://picsum.photos/seed/shoes/400/300', description: 'Light and comfortable shoes for daily running and gym.' },
  { name: 'Mechanical Keyboard', price: 3499, category: 'Electronics', stock: 8, image: 'https://picsum.photos/seed/keyboard/400/300', description: 'Blue switch mechanical keyboard with RGB backlight.' },
  { name: 'Water Bottle', price: 499, category: 'Home', stock: 50, image: 'https://picsum.photos/seed/bottle/400/300', description: 'Steel bottle that keeps drinks cold for 12 hours.' },
  { name: 'Desk Lamp', price: 899, category: 'Home', stock: 18, image: 'https://picsum.photos/seed/lamp/400/300', description: 'LED desk lamp with 3 brightness levels and USB charging port.' },
  { name: 'Notebook Pack', price: 349, category: 'Stationery', stock: 40, image: 'https://picsum.photos/seed/notebook/400/300', description: 'Pack of 5 ruled notebooks, 200 pages each.' },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Products added');
    process.exit();
  })
  .catch((err) => {
    console.log(err.message);
    process.exit(1);
  });