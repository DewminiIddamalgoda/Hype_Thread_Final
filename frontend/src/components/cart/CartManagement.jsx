import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaTrash, FaPlus, FaCreditCard, FaUser, FaMoneyBillWave, FaMobile, FaCheck, FaDownload, FaTimes, FaUpload } from 'react-icons/fa';

// Import the API functions from your service file
import { getCartItems, removeFromCart, createOrder } from '../../services/api';
import AddToCartForm from './AddToCartForm';
// These utility functions for PDF generation are assumed to exist.
import { generateInvoicePDF, generateReceiptPDF } from '../../utils/invoiceGenerator';
import Navbar_Dev from '../Header';
import Footer from '../Footer';
import './cart.css';

function CartManagement() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '' });
  const [shippingAddress, setShippingAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: 'Sri Lanka' });
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const [processingOrder, setProcessingOrder] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [generatedOrder, setGeneratedOrder] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [validationErrors, setValidationErrors] = useState({ name: '', email: '', phone: '' });
  const [paymentSlip, setPaymentSlip] = useState(null);
  const [paymentSlipPreview, setPaymentSlipPreview] = useState('');

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cartData = await getCartItems();
      setCart(cartData);
    } catch (error) {
      console.error('Error loading cart:', error);
      alert('Could not load cart from the server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await loadCart();
    } catch (error) {
      console.error('Error removing item:', error);
      alert('Failed to remove item. Please try again.');
    }
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.1);
    const shipping = subtotal > 0 ? 500 : 0;
    const total = subtotal + tax + shipping;
    return { subtotal, tax, shipping, total };
  };

  const { subtotal, tax, shipping, total } = calculateTotals();

  const processCheckout = async () => {
    if (!validateAllCustomerInfo()) {
      alert('Please fix the errors in customer information.');
      return;
    }
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.zipCode) {
      alert('Please fill in all required shipping address fields.');
      return;
    }

    setProcessingOrder(true);
    try {
      const orderData = {
        customerInfo, shippingAddress, paymentMethod,
        items: cart, subtotal, tax, shipping, total,
      };
      const newOrder = await createOrder(orderData);
      alert(`Order created successfully! Your Order ID is: ${newOrder.orderId}`);
      setCart([]);
      setShowCheckout(false);
      setCustomerInfo({ name: '', email: '', phone: '' });
      setShippingAddress({ street: '', city: '', state: '', zipCode: '', country: 'Sri Lanka' });
      setGeneratedOrder(newOrder);
      setOrderComplete(true);
    } catch (error) {
      console.error('Error creating order:', error);
      alert(error.response?.data?.message || 'A server error occurred.');
    } finally {
      setProcessingOrder(false);
    }
  };
  
  const handleItemAdded = async () => {
    await loadCart();
    setShowAddForm(false);
  };

  // --- Validation and helper functions ---
  const validateName = (name) => {
    if (!name.trim()) return 'Full name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  };
  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email format';
    return '';
  };
  const validatePhone = (phone) => {
    if (!phone.trim()) return 'Phone number is required';
    if (!/^(?:\+94|0)?\d{9,10}$/.test(phone.replace(/\D/g, ''))) return 'Invalid phone number';
    return '';
  };
  const handleCustomerInfoChange = (field, value) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
    let error = '';
    if (field === 'name') error = validateName(value);
    if (field === 'email') error = validateEmail(value);
    if (field === 'phone') error = validatePhone(value);
    setValidationErrors(prev => ({ ...prev, [field]: error }));
  };
  const validateAllCustomerInfo = () => {
    const errors = {
      name: validateName(customerInfo.name),
      email: validateEmail(customerInfo.email),
      phone: validatePhone(customerInfo.phone)
    };
    setValidationErrors(errors);
    return !Object.values(errors).some(Boolean);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      setPaymentSlip(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentSlipPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- STYLES ---
  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)', borderRadius: 18, padding: 24,
    backdropFilter: 'blur(6px)', marginBottom: 20,
  };
  const inputStyle = {
    width: '100%', padding: '12px 16px', background: 'rgba(17,24,39,0.6)',
    border: '1px solid var(--card-border)', borderRadius: 12, color: 'var(--text)',
    fontSize: 14, outline: 'none', transition: 'border-color 0.2s ease'
  };
  const errorStyle = { color: '#ef4444', fontSize: 12, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 };

  if (loading) {
    return (
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ width: 40, height: 40, border: '3px solid var(--card-border)', borderTop: '3px solid var(--accent-1)',
            borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px'
          }} />
          <p style={{ color: 'var(--muted)' }}>Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar_Dev />
      <div className="cart-page">
        <div className="grid-overlay"></div>
        <div>
          {/* FIXED: The success modal JSX is now correctly implemented here */}
          {orderComplete && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
              <div style={{ ...cardStyle, maxWidth: 500, textAlign: 'center', padding: 40 }}>
                <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(16,185,129,0.5))',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px', animation: 'pulse 2s infinite' }}>
                  <FaCheck style={{ fontSize: 32, color: 'var(--accent-3)' }} />
                </div>
                <h2 style={{ margin: '0 0 16px', fontSize: 24, fontWeight: 700, color: 'var(--accent-3)' }}>Order Placed!</h2>
                <p style={{ margin: '0 0 8px', color: 'var(--muted)' }}>
                  Order ID: <span style={{ fontWeight: 600, color: 'var(--text)' }}>{generatedOrder?.orderId}</span>
                </p>
                <p style={{ margin: '0 0 24px', color: 'var(--muted)' }}>
                  Total: <span style={{ fontWeight: 600, color: 'var(--accent-3)' }}>LKR {generatedOrder?.total.toLocaleString()}</span>
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <button onClick={() => generateInvoicePDF(generatedOrder)} style={{ padding: '12px 24px', background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(59,130,246,0.4))', border: '1px solid rgba(59,130,246,0.5)', borderRadius: 12, color: 'var(--accent-1)', cursor: 'pointer', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}><FaDownload /> Download Invoice</button>
                  <button onClick={() => generateReceiptPDF(generatedOrder)} style={{ padding: '12px 24px', background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(16,185,129,0.4))', border: '1px solid rgba(16,185,129,0.5)', borderRadius: 12, color: 'var(--accent-3)', cursor: 'pointer', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}><FaDownload /> Download Receipt</button>
                  <button onClick={() => setOrderComplete(false)} style={{ padding: '12px 24px', background: 'rgba(156,163,175,0.2)', border: '1px solid rgba(156,163,175,0.3)', borderRadius: 12, color: 'var(--muted)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>Close</button>
                </div>
              </div>
            </div>
          )}

          {!showCheckout ? (
            // STYLED CART VIEW
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <FaShoppingCart /> Shopping Cart
                  {cart.length > 0 && <span style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-3)', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 800 }}>{cart.length} item{cart.length !== 1 ? 's' : ''}</span>}
                </h2>
                <button onClick={() => setShowAddForm(true)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 20px', background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(59,130,246,0.4))', border: '1px solid rgba(59,130,246,0.5)', borderRadius: 12, color: 'var(--accent-1)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}><FaPlus /> Add Item</button>
              </div>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40 }}>
                  <FaShoppingCart style={{ fontSize: 48, color: 'var(--muted)', marginBottom: 16 }} />
                  <h3 style={{ color: 'var(--muted)', marginBottom: 16 }}>Your cart is empty</h3>
                  <button
                    onClick={() => setShowAddForm(true)}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '14px 22px',
                      background: 'linear-gradient(135deg, rgba(59,130,246,0.35), rgba(59,130,246,0.5))',
                      border: '1px solid rgba(59,130,246,0.55)',
                      borderRadius: 14, color: 'var(--text)', cursor: 'pointer',
                      fontSize: 15, fontWeight: 700
                    }}
                  >
                    <FaPlus /> Add Item
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
                    {cart.map(item => (
                      <div key={item._id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto auto', gap: 16, padding: 16, background: 'rgba(17,24,39,0.4)', borderRadius: 12, border: '1px solid rgba(55,65,81,0.3)', alignItems: 'center' }}>
                        <div style={{ width: 80, height: 80, background: `url(${item.image}) center/cover`, borderRadius: 12, border: '1px solid rgba(55,65,81,0.3)' }} />
                        <div>
                          <h4 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600 }}>{item.name}</h4>
                          <div style={{ display: 'flex', gap: 16, fontSize: 14, color: 'var(--muted)' }}>
                            <span>Size: {item.size}</span><span>Color: {item.color}</span>
                          </div>
                        </div>
                        <div style={{minWidth: 100, textAlign: 'center', fontWeight: 600, fontSize: 16}}>
                            {item.quantity}
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 16, fontWeight: 600 }}>LKR {(item.price * item.quantity).toLocaleString()}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>LKR {item.price.toLocaleString()} each</div>
                        </div>
                        <button onClick={() => removeItem(item._id)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, color: '#ef4444', cursor: 'pointer' }}>
                          <FaTrash size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'end' }}>
                    <div />
                    <div style={{ minWidth: 300, padding: 20, background: 'rgba(17,24,39,0.6)', borderRadius: 16, border: '1px solid rgba(55,65,81,0.5)' }}>
                      <h3 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700 }}>Order Summary</h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Subtotal:</span><span>LKR {subtotal.toLocaleString()}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Tax (10%):</span><span>LKR {tax.toLocaleString()}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}><span>Shipping:</span><span>LKR {shipping.toLocaleString()}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, paddingTop: 16, borderTop: '1px solid rgba(55,65,81,0.5)', marginBottom: 20 }}><span>Total:</span><span style={{ color: 'var(--accent-3)' }}>LKR {total.toLocaleString()}</span></div>
                      <button onClick={() => setShowCheckout(true)} style={{ width: '100%', padding: '16px 24px', background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(16,185,129,0.4))', border: '1px solid rgba(16,185,129,0.5)', borderRadius: 12, color: 'var(--accent-3)', cursor: 'pointer', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><FaCreditCard /> Proceed to Checkout</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            // STYLED CHECKOUT VIEW
            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                <button
                  onClick={() => setShowCheckout(false)}
                  style={{
                    padding: '10px 16px',
                    background: 'rgba(59,130,246,0.2)',
                    border: '1px solid rgba(59,130,246,0.3)',
                    borderRadius: 12,
                    color: 'var(--accent-1)',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 600
                  }}
                >
                  ← Back to Cart
                </button>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Checkout</h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 32 }}>
                {/* LEFT COLUMN: FORMS */}
                <div>
                  {/* Customer Information */}
                  <div style={{ marginBottom: 24 }}>
                    <h3 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaUser /> Customer Information</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>Full Name *</label>
                        <input type="text" value={customerInfo.name} onChange={(e) => handleCustomerInfoChange('name', e.target.value)} style={{ ...inputStyle, borderColor: validationErrors.name ? '#ef4444' : 'var(--card-border)' }} placeholder="Enter your full name" />
                        {validationErrors.name && (<div style={errorStyle}>⚠️ {validationErrors.name}</div>)}
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>Email Address *</label>
                        <input type="email" value={customerInfo.email} onChange={(e) => handleCustomerInfoChange('email', e.target.value)} style={{ ...inputStyle, borderColor: validationErrors.email ? '#ef4444' : 'var(--card-border)' }} placeholder="Enter your email address" />
                        {validationErrors.email && (<div style={errorStyle}>⚠️ {validationErrors.email}</div>)}
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>Phone Number *</label>
                        <input type="tel" value={customerInfo.phone} onChange={(e) => handleCustomerInfoChange('phone', e.target.value)} style={{ ...inputStyle, borderColor: validationErrors.phone ? '#ef4444' : 'var(--card-border)' }} placeholder="e.g., 0771234567" />
                        {validationErrors.phone && (<div style={errorStyle}>⚠️ {validationErrors.phone}</div>)}
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div style={{ marginBottom: 24 }}>
                    <h3 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700 }}>Shipping Address</h3>
                    <div style={{ display: 'grid', gap: 16 }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>Street Address *</label>
                        <input type="text" value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} style={inputStyle} />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 16 }}>
                        <div>
                          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>City *</label>
                          <input type="text" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>State/Province</label>
                          <input type="text" value={shippingAddress.state} onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>ZIP Code *</label>
                          <input type="text" value={shippingAddress.zipCode} onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})} style={inputStyle} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>Payment Method</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
                      {/* Cash on Delivery */}
                      <div onClick={() => setPaymentMethod('cash_on_delivery')} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', background: paymentMethod === 'cash_on_delivery' ? 'rgba(16,185,129,0.15)' : 'rgba(17,24,39,0.6)', border: `2px solid ${paymentMethod === 'cash_on_delivery' ? 'rgba(16,185,129,0.5)' : 'var(--card-border)'}`, borderRadius: 16, cursor: 'pointer', transition: 'all 0.2s ease' }}>
                        <FaMoneyBillWave style={{ fontSize: 24, color: paymentMethod === 'cash_on_delivery' ? 'var(--accent-3)' : 'var(--muted)' }} />
                        <div>
                          <div style={{ fontWeight: 600, color: paymentMethod === 'cash_on_delivery' ? 'var(--accent-3)' : 'var(--text)' }}>Cash on Delivery</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Pay when you receive your order</div>
                        </div>
                      </div>
                      {/* Mobile Payment */}
                      <div onClick={() => setPaymentMethod('mobile_payment')} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', background: paymentMethod === 'mobile_payment' ? 'rgba(59,130,246,0.15)' : 'rgba(17,24,39,0.6)', border: `2px solid ${paymentMethod === 'mobile_payment' ? 'rgba(59,130,246,0.5)' : 'var(--card-border)'}`, borderRadius: 16, cursor: 'pointer', transition: 'all 0.2s ease' }}>
                        <FaMobile style={{ fontSize: 24, color: paymentMethod === 'mobile_payment' ? 'var(--accent-1)' : 'var(--muted)' }} />
                        <div>
                          <div style={{ fontWeight: 600, color: paymentMethod === 'mobile_payment' ? 'var(--accent-1)' : 'var(--text)' }}>Mobile Payment</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Upload payment slip after transfer</div>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Payment Upload Section */}
                    {paymentMethod === 'mobile_payment' && (
                      <div style={{ padding: 20, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 12, marginBottom: 24 }}>
                        <h4 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600 }}>Upload Payment Slip</h4>
                        <div style={{ border: '2px dashed rgba(59,130,246,0.3)', borderRadius: 12, padding: 24, textAlign: 'center', background: 'rgba(17,24,39,0.4)', position: 'relative' }}>
                          {!paymentSlipPreview ? (
                            <>
                              <FaUpload style={{ fontSize: 32, color: 'var(--accent-1)', marginBottom: 12 }} />
                              <p style={{ margin: '0 0 12px', color: 'var(--text)' }}>Click to upload or drag and drop</p>
                              <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>PNG, JPG up to 5MB</p>
                              <input type="file" accept="image/*" onChange={handleFileUpload} style={{ position: 'absolute', opacity: 0, top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer' }} />
                            </>
                          ) : (
                            <div style={{ position: 'relative' }}>
                              <img src={paymentSlipPreview} alt="Payment slip preview" style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8, objectFit: 'contain' }} />
                              <button onClick={() => { setPaymentSlip(null); setPaymentSlipPreview(''); }} style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: '50%', background: 'rgba(239,68,68,0.8)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FaTimes size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN: ORDER SUMMARY */}
                <div>
                  <div style={{ position: 'sticky', top: 20, padding: 24, background: 'rgba(17,24,39,0.6)', borderRadius: 16, border: '1px solid rgba(55,65,81,0.5)' }}>
                    <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>Order Summary</h3>
                    <div style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 12, borderBottom: '1px solid rgba(55,65,81,0.5)', paddingBottom: 16 }}>
                      {cart.map((item) => (
                        <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
                          <div>{item.name} <span style={{color: 'var(--muted)'}}>(x{item.quantity})</span></div>
                          <div style={{ fontWeight: 600 }}>LKR {(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Subtotal:</span><span>LKR {subtotal.toLocaleString()}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Tax (10%):</span><span>LKR {tax.toLocaleString()}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}><span>Shipping:</span><span>LKR {shipping.toLocaleString()}</span></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, paddingTop: 16, borderTop: '1px solid rgba(55,65,81,0.5)', marginBottom: 24 }}>
                      <span>Total:</span><span style={{ color: 'var(--accent-3)' }}>LKR {total.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={processCheckout}
                      disabled={processingOrder}
                      style={{ width: '100%', padding: '18px 24px', background: processingOrder ? 'rgba(156,163,175,0.2)' : 'linear-gradient(135deg, rgba(16,185,129,0.4), rgba(16,185,129,0.6))', border: `1px solid ${processingOrder ? 'rgba(156,163,175,0.3)' : 'rgba(16,185,129,0.5)'}`, borderRadius: 16, color: processingOrder ? 'var(--muted)' : 'var(--accent-3)', cursor: processingOrder ? 'not-allowed' : 'pointer', fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, transition: 'all 0.2s ease' }}
                    >
                      {processingOrder ? (
                        <>
                          <div style={{ width: 16, height: 16, border: '2px solid var(--muted)', borderTop: '2px solid var(--accent-3)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                          Processing...
                        </>
                      ) : (
                        <>
                          {paymentMethod === 'cash_on_delivery' ? <FaMoneyBillWave /> : <FaMobile />}
                          {paymentMethod === 'cash_on_delivery' ? 'Confirm & Pay on Delivery' : 'Confirm & Pay'}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showAddForm && <AddToCartForm onItemAdded={handleItemAdded} onClose={() => setShowAddForm(false)} />}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default CartManagement;