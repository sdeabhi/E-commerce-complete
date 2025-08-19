const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderDetailSchema = new Schema({
  orderId: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  discountApplied: {
    type: Number,
    default: 0, // Discount applied to this specific product (if any)
  },
  totalPrice: {
    type: Number,
    required: true, // Final price after applying discount for this product
  },
}, {
  timestamps: true,
});

// Middleware to apply product-specific discount
orderDetailSchema.pre('save', function (next) {
  if (this.discountApplied > 0) {
    this.totalPrice = this.price * this.quantity - this.discountApplied;
  } else {
    this.totalPrice = this.price * this.quantity;
  }
  next();
});

module.exports = mongoose.model('OrderDetail', orderDetailSchema);
