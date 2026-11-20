const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        price: Number,
        qty: Number,
      },
    ],
    total: Number,
    address: { type: String, required: true },
    status: { type: String, default: 'Placed' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);