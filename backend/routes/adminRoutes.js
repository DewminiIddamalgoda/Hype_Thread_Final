const express = require('express');
const router = express.Router();
const { getAllOrders, getOrderById, updateOrderStatus, deleteOrder } = require('../controllers/adminController');

router.get('/orders', getAllOrders);
router.get('/orders/:id', getOrderById);
router.patch('/orders/:id/status', updateOrderStatus);
router.delete('/orders/:id', deleteOrder);

module.exports = router;