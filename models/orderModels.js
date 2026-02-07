const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  "user": {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true
  },

  productList: {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },
    price: {
      type: Number,
      required: true
    }
  },


  "totalAmount": { type: Number },
  "paymentMethod": { type: String, enum: ["Cash", "UPI", "Card"], default: "Cash" },
  "orderStatus": { type: String, enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"], default: "Pending" },
  "deliveryAddress": { type: String },
  "orderDate": { type: Date, default: Date.now },
  "deliveryDate": { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);