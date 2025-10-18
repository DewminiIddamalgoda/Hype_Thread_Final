import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

// Mock data for demonstration
const mockOrders = [
  {
    id: 'ORD-001',
    customerId: 'CUST-001',
    customerName: 'I. Perera',
    customerEmail: 'iperera@email.com',
    customerPhone: '+94771234567',
    items: [
      {
        id: 'ITEM-001',
        name: 'Custom Polo Shirt',
        design: 'Company Logo Print',
        size: 'L',
        color: 'Navy Blue',
        quantity: 2,
        price: 3500,
        customization: 'Front chest logo, Back company name'
      },
      {
        id: 'ITEM-002',
        name: 'Round Neck T-Shirt',
        design: 'Event Merchandise',
        size: 'M',
        color: 'White',
        quantity: 3,
        price: 2200,
        customization: 'Full color front print'
      }
    ],
    subtotal: 13600,
    tax: 1360,
    shipping: 500,
    total: 15460,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    orderDate: new Date('2024-01-15T10:30:00'),
    expectedDelivery: new Date('2024-01-22T00:00:00'),
    shippingAddress: {
      street: '123 Galle Road',
      city: 'Colombo',
      state: 'Western Province',
      zipCode: '00300',
      country: 'Sri Lanka'
    },
    trackingNumber: 'TRK-HT-15460-2024',
    statusHistory: [
      { status: 'placed', date: new Date('2024-01-15T10:30:00'), note: 'Order placed successfully' },
      { status: 'confirmed', date: new Date('2024-01-15T11:15:00'), note: 'Payment confirmed' },
      { status: 'processing', date: new Date('2024-01-15T14:00:00'), note: 'Design approved, production started' }
    ],
    returnEligible: true,
    modifications: []
  },
  {
    id: 'ORD-002',
    customerId: 'CUST-002',
    customerName: 'K. Fernando',
    customerEmail: 'kfernando@email.com',
    customerPhone: '+94772345678',
    items: [
      {
        id: 'ITEM-003',
        name: 'Hoodie',
        design: 'University Logo',
        size: 'XL',
        color: 'Black',
        quantity: 1,
        price: 4500,
        customization: 'Embroidered logo on chest'
      }
    ],
    subtotal: 4500,
    tax: 450,
    shipping: 300,
    total: 5250,
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'bank_transfer',
    orderDate: new Date('2024-01-12T09:15:00'),
    expectedDelivery: new Date('2024-01-19T00:00:00'),
    shippingAddress: {
      street: '456 Kandy Road',
      city: 'Kandy',
      state: 'Central Province',
      zipCode: '20000',
      country: 'Sri Lanka'
    },
    trackingNumber: 'TRK-HT-5250-2024',
    statusHistory: [
      { status: 'placed', date: new Date('2024-01-12T09:15:00'), note: 'Order placed successfully' },
      { status: 'confirmed', date: new Date('2024-01-12T10:30:00'), note: 'Payment confirmed' },
      { status: 'processing', date: new Date('2024-01-13T08:00:00'), note: 'Production completed' },
      { status: 'shipped', date: new Date('2024-01-16T16:30:00'), note: 'Package dispatched via courier' }
    ],
    returnEligible: true,
    modifications: []
  },
  {
    id: 'ORD-003',
    customerId: 'CUST-003',
    customerName: 'D. Silva',
    customerEmail: 'dsilva@email.com',
    customerPhone: '+94773456789',
    items: [
      {
        id: 'ITEM-004',
        name: 'V-Neck T-Shirt',
        design: 'Birthday Party Theme',
        size: 'S',
        color: 'Pink',
        quantity: 5,
        price: 2000,
        customization: 'Photo print with text'
      }
    ],
    subtotal: 10000,
    tax: 1000,
    shipping: 400,
    total: 11400,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'cash_on_delivery',
    orderDate: new Date('2024-01-08T14:20:00'),
    expectedDelivery: new Date('2024-01-15T00:00:00'),
    actualDelivery: new Date('2024-01-14T11:30:00'),
    shippingAddress: {
      street: '789 Negombo Road',
      city: 'Gampaha',
      state: 'Western Province',
      zipCode: '11000',
      country: 'Sri Lanka'
    },
    trackingNumber: 'TRK-HT-11400-2024',
    statusHistory: [
      { status: 'placed', date: new Date('2024-01-08T14:20:00'), note: 'Order placed successfully' },
      { status: 'confirmed', date: new Date('2024-01-08T15:00:00'), note: 'Order confirmed' },
      { status: 'processing', date: new Date('2024-01-09T09:00:00'), note: 'Design approved, printing started' },
      { status: 'shipped', date: new Date('2024-01-12T13:15:00'), note: 'Out for delivery' },
      { status: 'delivered', date: new Date('2024-01-14T11:30:00'), note: 'Successfully delivered' }
    ],
    returnEligible: true,
    modifications: []
  }
];

// Mock cart data
let mockCart = [
  {
    id: 'CART-001',
    productId: 'PROD-001',
    name: 'Custom Polo Shirt',
    image: 'https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg',
    size: 'L',
    color: 'Navy Blue',
    customization: 'Company Logo',
    quantity: 2,
    price: 3500
  },
  {
    id: 'CART-002',
    productId: 'PROD-002',
    name: 'Round Neck T-Shirt',
    image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg',
    size: 'M',
    color: 'White',
    customization: 'Event Print',
    quantity: 1,
    price: 2200
  }
];

// Order Service API
export const orderService = {
  // Get all orders
  getAllOrders: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockOrders);
      }, 500);
    });
  },

  // Get order by ID
  getOrderById: (orderId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = mockOrders.find(o => o.id === orderId);
        if (order) {
          resolve(order);
        } else {
          reject(new Error('Order not found'));
        }
      }, 300);
    });
  },

  // Update order status
  updateOrderStatus: (orderId, newStatus, note = '') => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderIndex = mockOrders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
          mockOrders[orderIndex].status = newStatus;
          mockOrders[orderIndex].statusHistory.push({
            status: newStatus,
            date: new Date(),
            note: note || `Status updated to ${newStatus}`
          });
          
          // Update delivery date if delivered
          if (newStatus === 'delivered') {
            mockOrders[orderIndex].actualDelivery = new Date();
          }
        }
        resolve(mockOrders[orderIndex]);
      }, 300);
    });
  },

  // Cart management
  getCart: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCart);
      }, 200);
    });
  },

  addToCart: (item) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const existingItem = mockCart.find(cartItem => 
          cartItem.productId === item.productId && 
          cartItem.size === item.size && 
          cartItem.color === item.color
        );
        
        if (existingItem) {
          existingItem.quantity += item.quantity;
        } else {
          mockCart.push({
            ...item,
            id: `CART-${Date.now()}`
          });
        }
        resolve(mockCart);
      }, 200);
    });
  },

  updateCartItem: (cartItemId, quantity) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const itemIndex = mockCart.findIndex(item => item.id === cartItemId);
        if (itemIndex !== -1) {
          if (quantity > 0) {
            mockCart[itemIndex].quantity = quantity;
          } else {
            mockCart.splice(itemIndex, 1);
          }
        }
        resolve(mockCart);
      }, 200);
    });
  },

  removeFromCart: (cartItemId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockCart = mockCart.filter(item => item.id !== cartItemId);
        resolve(mockCart);
      }, 200);
    });
  },

  // Create new order from cart
  createOrder: (customerInfo, shippingAddress, paymentMethod) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newOrder = {
          id: `ORD-${String(mockOrders.length + 1).padStart(3, '0')}`,
          customerId: `CUST-${uuidv4().substr(0, 8)}`,
          customerName: customerInfo.name,
          customerEmail: customerInfo.email,
          customerPhone: customerInfo.phone,
          items: mockCart.map(item => ({
            ...item,
            id: `ITEM-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
          })),
          subtotal: mockCart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
          tax: Math.round(mockCart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.1),
          shipping: 500,
          total: 0,
          status: 'placed',
          paymentStatus: 'pending',
          paymentMethod,
          orderDate: new Date(),
          expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          shippingAddress,
          trackingNumber: `TRK-HT-${Date.now()}`,
          statusHistory: [
            { status: 'placed', date: new Date(), note: 'Order placed successfully' }
          ],
          returnEligible: true,
          modifications: []
        };
        
        newOrder.total = newOrder.subtotal + newOrder.tax + newOrder.shipping;
        mockOrders.unshift(newOrder);
        mockCart = []; // Clear cart after order
        resolve(newOrder);
      }, 800);
    });
  },

  // Handle returns
  createReturn: (orderId, items, reason) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderIndex = mockOrders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
          const returnId = `RET-${Date.now()}`;
          mockOrders[orderIndex].modifications.push({
            id: returnId,
            type: 'return',
            items,
            reason,
            status: 'requested',
            requestDate: new Date(),
            refundAmount: items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
          });
          resolve(returnId);
        }
      }, 300);
    });
  },

  // Send notifications (mock)
  sendNotification: (orderId, type, message) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Notification sent for order ${orderId}:`, { type, message });
        resolve({ success: true, notificationId: `NOTIF-${Date.now()}` });
      }, 100);
    });
  }
};