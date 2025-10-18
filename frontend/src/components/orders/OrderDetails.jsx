import React, { useState } from 'react';
import { FaArrowLeft, FaUser, FaMapMarkerAlt, FaCreditCard, FaBox, FaTruck, FaEdit } from 'react-icons/fa';
import { format } from 'date-fns';
import OrderStatusBadge from './OrderStatusBadge';
// NOTE: orderService is no longer needed as this component primarily displays data.

function OrderDetails({ order, onBack }) {
  if (!order) {
    return (
      <div style={{ textAlign: 'center', padding: 40 }}>
        <p style={{ color: 'var(--muted)' }}>No order selected. Please go back and choose an order to view its details.</p>
      </div>
    );
  }

  // --- No changes to styles ---
  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)',
    borderRadius: 18,
    padding: 20,
    backdropFilter: 'blur(6px)',
    marginBottom: 20
  };

  // This function calculates the progress bar percentage based on the order status
  const getStatusProgress = () => {
    const statuses = ['placed', 'confirmed', 'processing', 'shipped', 'delivered'];
    const currentIndex = statuses.indexOf(order.status);
    if (currentIndex === -1) return 0; // Handle 'cancelled' or other statuses
    return ((currentIndex + 1) / statuses.length) * 100;
  };

  return (
    <div>
      {/* Header */}
      <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 12, color: 'var(--accent-1)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            <FaArrowLeft /> Back to Orders
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Order Details</h1>
            {/* UPDATED: Display the user-friendly orderId */}
            <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontFamily: 'monospace' }}>Order #{order.orderId}</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <OrderStatusBadge status={order.status} />
          {order.status !== 'delivered' && order.status !== 'cancelled' && (
            <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, color: 'var(--accent-3)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
              <FaEdit /> Update Status
            </button>
          )}
        </div>
      </div>

      {/* Status Progress */}
      <div style={cardStyle}>
        <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>Order Progress</h3>
        <div style={{ position: 'relative', marginBottom: 30 }}>
          <div style={{ height: 4, background: 'rgba(55,65,81,0.5)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-1), var(--accent-3))', width: `${getStatusProgress()}%`, transition: 'width 0.5s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            {['Placed', 'Confirmed', 'Processing', 'Shipped', 'Delivered'].map((status, index) => {
              const isCompleted = ['placed', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.status) >= index;
              return (
                <div key={status} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: isCompleted ? 'var(--accent-3)' : 'rgba(55,65,81,0.5)', margin: '0 auto 8px', border: isCompleted ? '2px solid var(--accent-3)' : '2px solid rgba(55,65,81,0.5)', boxShadow: isCompleted ? '0 0 10px rgba(16,185,129,0.3)' : 'none' }} />
                  <span style={{ fontSize: 12, color: isCompleted ? 'var(--text)' : 'var(--muted)', fontWeight: isCompleted ? 600 : 400 }}>{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* LEFT COLUMN: Order Items & Summary */}
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaBox /> Order Items ({order.items.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {order.items.map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: 16, padding: 16, background: 'rgba(17,24,39,0.4)', borderRadius: 12, border: '1px solid rgba(55,65,81,0.3)' }}>
                <div style={{ width: 80, height: 80, background: `url(${item.image}) center/cover`, borderRadius: 12, border: '1px solid rgba(55,65,81,0.3)' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600 }}>{item.name}</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 8, fontSize: 14, color: 'var(--muted)' }}>
                    <span>Size: {item.size}</span>
                    <span>Color: {item.color}</span>
                    <span>Qty: {item.quantity}</span>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>LKR {item.price.toLocaleString()}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>{item.customization}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Order Summary */}
          <div style={{ marginTop: 24, padding: 20, background: 'rgba(17,24,39,0.4)', borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Subtotal:</span><span>LKR {order.subtotal.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Tax:</span><span>LKR {order.tax.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span>Shipping:</span><span>LKR {order.shipping.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, paddingTop: 12, borderTop: '1px solid rgba(55,65,81,0.5)' }}>
              <span>Total:</span><span style={{ color: 'var(--accent-3)' }}>LKR {order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Customer & Delivery Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Customer Info */}
          <div style={cardStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaUser /> Customer Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* UPDATED: Use the nested customerInfo object */}
              <div><span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Name</span><p style={{ margin: '2px 0 0', fontWeight: 600 }}>{order.customerInfo.name}</p></div>
              <div><span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Email</span><p style={{ margin: '2px 0 0' }}>{order.customerInfo.email}</p></div>
              <div><span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Phone</span><p style={{ margin: '2px 0 0' }}>{order.customerInfo.phone}</p></div>
            </div>
          </div>

          {/* Shipping Address */}
          <div style={cardStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaMapMarkerAlt /> Shipping Address</h3>
            <div style={{ lineHeight: 1.6 }}>
              {/* UPDATED: Use the nested shippingAddress object */}
              <p style={{ margin: 0, fontWeight: 600 }}>{order.shippingAddress.street}</p>
              <p style={{ margin: 0 }}>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
              <p style={{ margin: 0 }}>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Payment Info */}
          <div style={cardStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaCreditCard /> Payment Info</h3>
            <div>
              <div style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Payment Method</span>
                <p style={{ margin: '2px 0 0', textTransform: 'capitalize' }}>{order.paymentMethod.replace('_', ' ')}</p>
              </div>
              <div>
                <span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Payment Status</span>
                {/* Note: The backend model doesn't have paymentStatus, you can add it later if needed */}
                <p style={{ margin: '2px 0 0', color: 'var(--accent-3)', fontWeight: 600, textTransform: 'capitalize' }}>Paid</p>
              </div>
            </div>
          </div>

          {/* Tracking Info (if needed, otherwise can be removed) */}
          <div style={cardStyle}>
            <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FaTruck /> Tracking Info</h3>
            <div>
              <div style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase' }}>Order Date</span>
                <p style={{ margin: '2px 0 0' }}>{format(new Date(order.createdAt), 'MMM dd, yyyy')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;