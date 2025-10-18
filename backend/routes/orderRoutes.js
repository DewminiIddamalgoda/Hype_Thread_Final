import express from 'express';
import { createOrder, trackOrder } from '../controllers/orderController.js';

const router = express.Router();

router.post('/checkout', createOrder);
router.get('/track/:orderId', trackOrder);

export default router;