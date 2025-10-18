import axios from 'axios';

// The base URL of your running backend server
const API_URL = 'http://localhost:5000/api';

/**
 * Cart API functions
 */

// POST /api/cart/add
export const addToCart = async (itemData) => {
  try {
    // We send the item data to the backend endpoint
    const response = await axios.post(`${API_URL}/cart/add`, itemData);
    return response.data; // Return the saved item data from the server
  } catch (error) {
    // If there's an error, log it and re-throw it so the component can handle it
    console.error('Error adding item to cart:', error.response ? error.response.data : error.message);
    throw error;
  }
};

// GET /api/cart
export const getCartItems = async () => {
  try {
    const response = await axios.get(`${API_URL}/cart`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cart items:', error.response ? error.response.data : error.message);
    throw error;
  }
};

// DELETE /api/cart/:id
export const removeFromCart = async (itemId) => {
  try {
    const response = await axios.delete(`${API_URL}/cart/${itemId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing item from cart:', error.response ? error.response.data : error.message);
    throw error;
  }
};

// Add other API functions for orders and admin panel here later...

// --- Order API functions ---

/**
 * Sends the checkout data to the backend to create a new order.
 * @param {object} orderData - The complete order details.
 * @returns {Promise<object>} The data of the created order from the server.
 */
export const createOrder = async (orderData) => {
  try {
    // Make a POST request to the '/api/orders/checkout' endpoint
    const response = await axios.post(`${API_URL}/orders/checkout`, orderData);
    return response.data;
  } catch (error) {
    console.error('API Error: Could not create order.', error.response || error.message);
    throw error;
  }
};


// --- Admin API functions ---

/**
 * Fetches all orders from the admin endpoint.
 * @returns {Promise<Array>} A list of all orders.
 */
export const getAllAdminOrders = async () => {
  try {
    const response = await axios.get(`${API_URL}/admin/orders`);
    // Backend returns { success: true, data: orders }
    return response.data.data || [];
  } catch (error) {
    console.error('API Error: Could not fetch admin orders.', error.response || error.message);
    throw error;
  }
};

/**
 * Updates the status of a specific order.
 * @param {string} orderId - The database _id of the order.
 * @param {string} newStatus - The new status to set.
 * @returns {Promise<object>} The updated order object.
 */
export const updateOrderStatus = async (orderId, newStatus) => {
    try {
        // The body of the request is an object with the new status
        const response = await axios.put(`${API_URL}/admin/orders/${orderId}/status`, { status: newStatus });
        // Backend returns { success: true, data: order }
        return response.data.data;
    } catch (error) {
        console.error('API Error: Could not update order status.', error.response || error.message);
        throw error;
    }
};


// --- Order Tracking API function ---

/**
 * Fetches a single order by its user-friendly orderId.
 * @param {string} orderId - The user-friendly ID (e.g., ORD-XYZ123).
 * @returns {Promise<object>} The full order object.
 */
export const trackOrderById = async (orderId) => {
  try {
    const response = await axios.get(`${API_URL}/orders/track/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('API Error: Could not track order.', error.response || error.message);
    // Let the component handle the error to display a message
    throw error;
  }
};