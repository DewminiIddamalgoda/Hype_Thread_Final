import CartItem from '../models/cartItemModel.js';

// @desc    Get all items from cart
// @route   GET /api/cart
// @access  Public
const getCartItems = async (req, res) => {
  try {
    const items = await CartItem.find({});
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

// @desc    Add an item to the cart
// @route   POST /api/cart/add
// @access  Public
const addToCart = async (req, res) => {
  try {
    const { name, image, size, color, customization, quantity, price } = req.body;
    
    // Optional: Check if a similar item already exists and update quantity
    // This logic can be added later if needed.

    const newItem = new CartItem({
      name,
      image,
      size,
      color,
      customization,
      quantity: Number(quantity),
      price: Number(price),
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: 'Error adding to cart: ' + error.message });
  }
};

// @desc    Remove an item from the cart
// @route   DELETE /api/cart/:id
// @access  Public
const removeFromCart = async (req, res) => {
  try {
    const item = await CartItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    await item.deleteOne(); // Mongoose v6+ uses deleteOne()
    res.status(200).json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

export {
  getCartItems,
  addToCart,
  removeFromCart,
};