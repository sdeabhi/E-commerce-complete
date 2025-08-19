const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  promoCode: {
    type: Schema.Types.ObjectId,
    ref: 'Promocode',
    default: null, // If no promo code is used
  },
  discountApplied: {
    type: Number,
    default: 0, // Discount applied to the whole order
  },
  finalAmount: {
    type: Number,
    required: true, // Final amount after applying discounts
  },
  orderStatus: {
    type: String,
    enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'paypal', 'cod'], // Example payment methods
    required: true,
  },
  shippingAddress: {
    type: Schema.Types.ObjectId,
    ref: 'Address',
    required: true,
  },
  orderDate: {
    type: Date,
    default: Date.now,
  },
  orderDetails: [{
    type: Schema.Types.ObjectId,
    ref: 'OrderDetail',
    required: true, // Reference to the OrderDetail schema for each item in the order
  }],
}, {
  timestamps: true,
});

// Middleware to apply the discount based on the promo code
orderSchema.pre('save', async function (next) {
  if (this.promoCode) {
    const promocode = await mongoose.model('Promocode').findById(this.promoCode);

    if (promocode) {
      // Validate if the promo code is still valid
      if (promocode.isActive && promocode.expiryDate >= Date.now() && promocode.usedCount < promocode.usageLimit) {
        let discount = 0;

        // Calculate the discount based on promo code type
        if (promocode.discountType === 'flat') {
          discount = promocode.discountValue;
        } else if (promocode.discountType === 'percentage') {
          discount = (this.totalAmount * promocode.discountValue) / 100;
        }

        // Apply the discount
        this.discountApplied = discount;
        this.finalAmount = this.totalAmount - discount;

        // Update the used count for the promo code
        promocode.usedCount += 1;
        await promocode.save();
      } else {
        // If the promo code is invalid, clear the promo code and discount
        this.promoCode = null;
        this.discountApplied = 0;
        this.finalAmount = this.totalAmount;
      }
    }
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
