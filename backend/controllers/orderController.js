import Order from '../models/orderModel.js';
import CartItem from '../models/cartItemModel.js';

// @desc    Create a new order (checkout)
// @route   POST /api/orders/checkout
// @access  Public
const createOrder = async (req, res) => {
  try {
    const { customerInfo, shippingAddress, paymentMethod, items, subtotal, tax, shipping, total } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cannot create an order with an empty cart' });
    }

    const newOrder = new Order({
      customerInfo,
      shippingAddress,
      paymentMethod,
      items,
      subtotal,
      tax,
      shipping,
      total,
    });

    const savedOrder = await newOrder.save();
    
    // Clear the cart after the order is successfully created
    await CartItem.deleteMany({});
    
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: 'Error creating order: ' + error.message });
  }
};

// @desc    Get order details by orderId for tracking
// @route   GET /api/orders/track/:orderId
// @access  Public
const trackOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

export {
  createOrder,
  trackOrder,
};