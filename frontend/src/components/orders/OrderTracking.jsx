import React, { useState } from 'react';
import { FaSearch, FaTruck, FaMapMarkerAlt, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { format } from 'date-fns';

// CHANGED: Import the new API function
import { trackOrderById } from '../../services/api'; 
import OrderStatusBadge from './OrderStatusBadge';

function OrderTracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // CHANGED: This function now calls the dedicated backend endpoint
  const trackOrder = async () => {
    if (!trackingNumber.trim()) {
      setError('Please enter an Order ID.');
      return;
    }

    setLoading(true);
    setError('');
    setTrackingResult(null);

    try {
      const orderData = await trackOrderById(trackingNumber.trim());
      setTrackingResult(orderData);
    } catch (err) {
      console.error('Error tracking order:', err);
      // Use the specific error message from the backend if it exists
      const errorMessage = err.response?.data?.message || 'An error occurred while tracking the order.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- No changes to styles or helper functions ---
  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)',
    borderRadius: 18,
    padding: 20,
    backdropFilter: 'blur(6px)',
    marginBottom: 20
  };

  const getEstimatedDeliveryDays = (status) => {
    const daysMap = { 'placed': 7, 'confirmed': 6, 'processing': 4, 'shipped': 2, 'delivered': 0 };
    return daysMap[status] || 7;
  };
  
  const getStatusProgress = () => {
    if (!trackingResult) return 0;
    const statuses = ['placed', 'confirmed', 'processing', 'shipped', 'delivered'];
    const currentIndex = statuses.indexOf(trackingResult.status);
    if (currentIndex === -1) return 0;
    return ((currentIndex + 1) / statuses.length) * 100;
  };

  return (
    <div>
      {/* Search Section (No JSX changes needed) */}
      <div style={cardStyle}>
        <h2 style={{ margin: '0 0 24px', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}><FaTruck /> Track Your Order</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 24, fontSize: 14 }}>Enter your order ID to get real-time updates on your order status and delivery information.</p>
        <div style={{ display: 'flex', gap: 12, maxWidth: 600 }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 14 }} />
            <input type="text" placeholder="Enter Order ID (e.g., ORD-ABC12345)" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && trackOrder()}
              style={{ width: '100%', padding: '16px 16px 16px 48px', background: 'rgba(17,24,39,0.6)', border: '1px solid var(--card-border)', borderRadius: 12, color: 'var(--text)', fontSize: 16, outline: 'none' }} />
          </div>
          <button onClick={trackOrder} disabled={loading || !trackingNumber.trim()} style={{ padding: '16px 32px', background: loading ? 'rgba(156,163,175,0.2)' : 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(59,130,246,0.4))', border: `1px solid ${loading ? 'rgba(156,163,175,0.3)' : 'rgba(59,130,246,0.5)'}`, borderRadius: 12, color: loading ? 'var(--muted)' : 'var(--accent-1)', cursor: loading || !trackingNumber.trim() ? 'not-allowed' : 'pointer', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, opacity: !trackingNumber.trim() ? 0.5 : 1 }}>
            {loading ? ( <><div style={{ width: 16, height: 16, border: '2px solid var(--muted)', borderTop: '2px solid var(--accent-1)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} /> Tracking...</>
            ) : ( <><FaSearch /> Track Order</> )}
          </button>
        </div>
        {error && ( <div style={{ marginTop: 16, padding: 12, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, color: '#ef4444', fontSize: 14 }}>{error}</div> )}
      </div>

      {/* Tracking Results */}
      {trackingResult && (
        <div style={cardStyle}>
          {/* UPDATED: Order Info Header now uses correct fields */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid rgba(55,65,81,0.3)' }}>
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 700 }}>Order #{trackingResult.orderId}</h3>
              <p style={{ margin: 0, color: 'var(--muted)' }}>Placed on {format(new Date(trackingResult.createdAt), 'MMMM dd, yyyy')}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <OrderStatusBadge status={trackingResult.status} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 32 }}>
            {/* Status Timeline */}
            <div>
              <h4 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>Order Journey</h4>
              {/* Progress Bar */}
              <div style={{ position: 'relative', marginBottom: 40 }}>
                  <div style={{ height: 4, background: 'rgba(55,65,81,0.3)', borderRadius: 2 }}>
                      <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-1), var(--accent-3))', width: `${getStatusProgress()}%`, borderRadius: 2, transition: 'width 0.8s ease' }} />
                  </div>
              </div>

              {/* REMOVED: Status History section is removed to match backend model */}
              
              {/* What's Next section (no changes needed) */}
            </div>

            {/* Delivery Information */}
            <div>
              {/* Delivery Details */}
              <div style={{ padding: 20, background: 'rgba(17,24,39,0.4)', borderRadius: 16, border: '1px solid rgba(55,65,81,0.3)', marginBottom: 20 }}>
                <h4 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaTruck /> Delivery Information</h4>
                {/* UPDATED: Corrected fields for address */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><FaMapMarkerAlt style={{ color: 'var(--accent-2)', fontSize: 14 }} /><span style={{ fontSize: 14, fontWeight: 600 }}>Delivery Address</span></div>
                  <div style={{ margin: '0 0 0 22px', fontSize: 14, lineHeight: 1.4 }}>
                    <p style={{ margin: 0 }}>{trackingResult.shippingAddress.street}</p>
                    <p style={{ margin: 0 }}>{trackingResult.shippingAddress.city}, {trackingResult.shippingAddress.state}</p>
                    <p style={{ margin: 0 }}>{trackingResult.shippingAddress.zipCode}, {trackingResult.shippingAddress.country}</p>
                  </div>
                </div>
                {trackingResult.status !== 'delivered' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 12, background: 'rgba(16,185,129,0.1)', borderRadius: 8, border: '1px solid rgba(16,185,129,0.2)' }}>
                    <FaClock style={{ color: 'var(--accent-3)', fontSize: 14 }} />
                    <span style={{ fontSize: 12, color: 'var(--accent-3)', fontWeight: 600 }}>{getEstimatedDeliveryDays(trackingResult.status)} days remaining</span>
                  </div>
                )}
              </div>

              {/* Order Items Summary */}
              <div style={{ padding: 20, background: 'rgba(17,24,39,0.4)', borderRadius: 16, border: '1px solid rgba(55,65,81,0.3)' }}>
                <h4 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700 }}>Order Items</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {trackingResult.items.slice(0, 3).map((item, index) => (
                    // UPDATED: Use item._id for the key
                    <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>Qty: {item.quantity} • {item.size} • {item.color}</div>
                      </div>
                      <div style={{ fontWeight: 600 }}>LKR {(item.price * item.quantity).toLocaleString()}</div>
                    </div>
                  ))}
                  {trackingResult.items.length > 3 && <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>+{trackingResult.items.length - 3} more item(s)</div>}
                  <div style={{ borderTop: '1px solid rgba(55,65,81,0.3)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700 }}>
                    <span>Total:</span>
                    <span style={{ color: 'var(--accent-3)' }}>LKR {trackingResult.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              {/* ... Contact Support section ... */}
            </div>
          </div>
        </div>
      )}

      {/* Sample Orders section (no changes needed) */}
    </div>
  );
}

export default OrderTracking;