import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  // In a real multi-user app, you would link this to a user ID
  // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
  customization: { type: String, default: 'No customization' },
  image: { type: String, required: true },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

const CartItem = mongoose.model('CartItem', cartItemSchema);

export default CartItem;