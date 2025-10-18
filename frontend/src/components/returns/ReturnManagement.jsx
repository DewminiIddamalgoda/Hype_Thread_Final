import React, { useState, useEffect } from 'react';
import { FaUndoAlt, FaClipboardList, FaCheckCircle, FaTimesCircle, FaEye, FaFilter } from 'react-icons/fa';
import { orderService } from '../../services/orderService';
import { format } from 'date-fns';

function ReturnManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [returnReason, setReturnReason] = useState('');
  const [returnItems, setReturnItems] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrders();
      // Filter orders that are eligible for returns or have existing returns
      const eligibleOrders = data.filter(order => 
        order.returnEligible || order.modifications.some(mod => mod.type === 'return')
      );
      setOrders(eligibleOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const initiateReturn = (order) => {
    setSelectedOrder(order);
    setReturnItems(order.items.map(item => ({ ...item, selected: false, returnQuantity: 0 })));
    setReturnReason('');
    setShowReturnForm(true);
  };

  const handleItemSelection = (index, selected) => {
    const updatedItems = [...returnItems];
    updatedItems[index].selected = selected;
    if (selected) {
      updatedItems[index].returnQuantity = updatedItems[index].quantity;
    } else {
      updatedItems[index].returnQuantity = 0;
    }
    setReturnItems(updatedItems);
  };

  const handleQuantityChange = (index, quantity) => {
    const updatedItems = [...returnItems];
    updatedItems[index].returnQuantity = Math.min(quantity, updatedItems[index].quantity);
    setReturnItems(updatedItems);
  };

  const submitReturn = async () => {
    const selectedItems = returnItems.filter(item => item.selected && item.returnQuantity > 0);
    
    if (selectedItems.length === 0) {
      alert('Please select at least one item to return');
      return;
    }

    if (!returnReason.trim()) {
      alert('Please provide a reason for the return');
      return;
    }

    try {
      await orderService.createReturn(selectedOrder.id, selectedItems, returnReason);
      alert('Return request submitted successfully!');
      setShowReturnForm(false);
      setSelectedOrder(null);
      await loadOrders();
    } catch (error) {
      console.error('Error submitting return:', error);
      alert('Error submitting return. Please try again.');
    }
  };

  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)',
    borderRadius: 18,
    padding: 20,
    backdropFilter: 'blur(6px)',
    marginBottom: 20
  };

  const getReturnStatus = (order) => {
    const returnModifications = order.modifications.filter(mod => mod.type === 'return');
    if (returnModifications.length === 0) return null;
    return returnModifications[returnModifications.length - 1].status;
  };

  const getReturnStatusBadge = (status) => {
    const statusConfig = {
      requested: { bg: 'rgba(250,204,21,0.15)', fg: '#fbbf24', label: 'Requested' },
      approved: { bg: 'rgba(16,185,129,0.15)', fg: '#10b981', label: 'Approved' },
      rejected: { bg: 'rgba(239,68,68,0.15)', fg: '#ef4444', label: 'Rejected' },
      completed: { bg: 'rgba(16,185,129,0.15)', fg: '#10b981', label: 'Completed' }
    };

    const config = statusConfig[status] || { bg: 'rgba(156,163,175,0.15)', fg: '#9ca3af', label: status };

    return (
      <span
        style={{
          padding: '4px 12px',
          borderRadius: 16,
          fontSize: 11,
          fontWeight: 800,
          background: config.bg,
          color: config.fg,
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}
      >
        {config.label}
      </span>
    );
  };

  const filteredOrders = orders.filter(order => {
    if (filterStatus === 'all') return true;
    const returnStatus = getReturnStatus(order);
    if (filterStatus === 'eligible') return !returnStatus && order.returnEligible;
    return returnStatus === filterStatus;
  });

  if (loading) {
    return (
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ 
            width: 40, 
            height: 40, 
            border: '3px solid var(--card-border)', 
            borderTop: '3px solid var(--accent-1)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <p style={{ color: 'var(--muted)' }}>Loading return management...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {!showReturnForm ? (
        // Main Return Management View
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
              <FaUndoAlt />
              Returns & Modifications
            </h2>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                padding: '8px 12px',
                background: 'rgba(17,24,39,0.6)',
                border: '1px solid var(--card-border)',
                borderRadius: 8,
                color: 'var(--text)',
                fontSize: 14,
                outline: 'none'
              }}
            >
              <option value="all">All Orders</option>
              <option value="eligible">Return Eligible</option>
              <option value="requested">Return Requested</option>
              <option value="approved">Return Approved</option>
              <option value="rejected">Return Rejected</option>
              <option value="completed">Return Completed</option>
            </select>
          </div>

          {/* Statistics Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {[
              { 
                label: 'Return Eligible Orders', 
                value: orders.filter(o => o.returnEligible && !getReturnStatus(o)).length,
                color: 'rgba(59,130,246,0.3)' 
              },
              { 
                label: 'Pending Returns', 
                value: orders.filter(o => getReturnStatus(o) === 'requested').length,
                color: 'rgba(250,204,21,0.3)' 
              },
              { 
                label: 'Approved Returns', 
                value: orders.filter(o => getReturnStatus(o) === 'approved').length,
                color: 'rgba(16,185,129,0.3)' 
              },
              { 
                label: 'Completed Returns', 
                value: orders.filter(o => getReturnStatus(o) === 'completed').length,
                color: 'rgba(168,85,247,0.3)' 
              }
            ].map((stat, index) => (
              <div key={index} style={{
                padding: 16,
                background: 'rgba(17,24,39,0.4)',
                border: '1px solid rgba(55,65,81,0.3)',
                borderRadius: 12,
                textAlign: 'center'
              }}>
                <div style={{ 
                  fontSize: 24, 
                  fontWeight: 800, 
                  color: 'var(--text)',
                  marginBottom: 4 
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Orders Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, minWidth: 800 }}>
              <thead>
                <tr style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'left' }}>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Order ID</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Customer</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Order Date</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Total</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Status</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Return Status</th>
                  <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, index) => {
                  const returnStatus = getReturnStatus(order);
                  return (
                    <tr
                      key={order.id}
                      style={{
                        background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                        transition: 'background 0.2s ease'
                      }}
                    >
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--accent-1)' }}>
                          {order.id}
                        </span>
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        <div>
                          <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>{order.customerEmail}</div>
                        </div>
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        {format(order.orderDate, 'MMM dd, yyyy')}
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        <span style={{ fontWeight: 600 }}>LKR {order.total.toLocaleString()}</span>
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        <span style={{ 
                          padding: '4px 8px', 
                          background: 'rgba(16,185,129,0.15)', 
                          color: '#10b981', 
                          borderRadius: 12, 
                          fontSize: 11,
                          fontWeight: 700,
                          textTransform: 'uppercase'
                        }}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        {returnStatus ? getReturnStatusBadge(returnStatus) : (
                          order.returnEligible ? (
                            <span style={{ 
                              color: 'var(--accent-3)', 
                              fontSize: 12, 
                              fontWeight: 600 
                            }}>
                              Eligible
                            </span>
                          ) : (
                            <span style={{ 
                              color: 'var(--muted)', 
                              fontSize: 12 
                            }}>
                              Not Eligible
                            </span>
                          )
                        )}
                      </td>
                      <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {order.returnEligible && !returnStatus && (
                            <button
                              onClick={() => initiateReturn(order)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '8px 12px',
                                background: 'rgba(239,68,68,0.2)',
                                border: '1px solid rgba(239,68,68,0.3)',
                                borderRadius: 8,
                                color: '#ef4444',
                                cursor: 'pointer',
                                fontSize: 12,
                                fontWeight: 600
                              }}
                            >
                              <FaUndoAlt size={10} />
                              Request Return
                            </button>
                          )}
                          
                          {returnStatus && (
                            <button
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '8px 12px',
                                background: 'rgba(59,130,246,0.2)',
                                border: '1px solid rgba(59,130,246,0.3)',
                                borderRadius: 8,
                                color: 'var(--accent-1)',
                                cursor: 'pointer',
                                fontSize: 12,
                                fontWeight: 600
                              }}
                            >
                              <FaEye size={10} />
                              View Return
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40 }}>
                <FaClipboardList style={{ fontSize: 48, color: 'var(--muted)', marginBottom: 16 }} />
                <h3 style={{ color: 'var(--muted)', marginBottom: 8 }}>No orders found</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                  {filterStatus === 'all' 
                    ? 'No orders with return eligibility found.' 
                    : `No orders with ${filterStatus} status found.`
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        // Return Request Form
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <button
              onClick={() => setShowReturnForm(false)}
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
              ← Back to Returns
            </button>
            <div>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Request Return</h2>
              <p style={{ margin: '4px 0 0', color: 'var(--muted)' }}>Order {selectedOrder?.id}</p>
            </div>
          </div>

          {/* Order Info */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: 20, 
            marginBottom: 24,
            padding: 16,
            background: 'rgba(17,24,39,0.4)',
            borderRadius: 12
          }}>
            <div>
              <h4 style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--muted)', textTransform: 'uppercase' }}>Customer</h4>
              <p style={{ margin: 0, fontWeight: 600 }}>{selectedOrder?.customerName}</p>
              <p style={{ margin: '2px 0 0', fontSize: 14, color: 'var(--muted)' }}>{selectedOrder?.customerEmail}</p>
            </div>
            <div>
              <h4 style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--muted)', textTransform: 'uppercase' }}>Order Details</h4>
              <p style={{ margin: 0 }}>Total: <span style={{ fontWeight: 600 }}>LKR {selectedOrder?.total.toLocaleString()}</span></p>
              <p style={{ margin: '2px 0 0', fontSize: 14, color: 'var(--muted)' }}>
                Ordered: {selectedOrder && format(selectedOrder.orderDate, 'MMM dd, yyyy')}
              </p>
            </div>
          </div>

          {/* Items Selection */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700 }}>Select Items to Return</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {returnItems.map((item, index) => (
                <div key={index} style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto auto',
                  gap: 16,
                  padding: 16,
                  background: 'rgba(17,24,39,0.4)',
                  borderRadius: 12,
                  border: `1px solid ${item.selected ? 'rgba(239,68,68,0.5)' : 'rgba(55,65,81,0.3)'}`,
                  alignItems: 'center'
                }}>
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={(e) => handleItemSelection(index, e.target.checked)}
                    style={{
                      width: 16,
                      height: 16,
                      accentColor: '#ef4444'
                    }}
                  />
                  
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 600 }}>{item.name}</h4>
                    <div style={{ fontSize: 14, color: 'var(--muted)' }}>
                      Size: {item.size} • Color: {item.color} • Price: LKR {item.price.toLocaleString()}
                    </div>
                    {item.customization && (
                      <div style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic', marginTop: 2 }}>
                        {item.customization}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, color: 'var(--muted)' }}>Return Qty:</span>
                    <input
                      type="number"
                      min="0"
                      max={item.quantity}
                      value={item.returnQuantity}
                      onChange={(e) => handleQuantityChange(index, parseInt(e.target.value) || 0)}
                      disabled={!item.selected}
                      style={{
                        width: 60,
                        padding: '6px 8px',
                        background: 'rgba(17,24,39,0.6)',
                        border: '1px solid var(--card-border)',
                        borderRadius: 6,
                        color: 'var(--text)',
                        fontSize: 14,
                        textAlign: 'center',
                        outline: 'none'
                      }}
                    />
                    <span style={{ fontSize: 14, color: 'var(--muted)' }}>/ {item.quantity}</span>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 600 }}>
                      LKR {(item.price * item.returnQuantity).toLocaleString()}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>refund amount</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Return Reason */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 700 }}>Reason for Return</h3>
            <textarea
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              placeholder="Please explain why you want to return these items..."
              rows={4}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(17,24,39,0.6)',
                border: '1px solid var(--card-border)',
                borderRadius: 12,
                color: 'var(--text)',
                fontSize: 14,
                resize: 'vertical',
                outline: 'none',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Return Summary */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: 20,
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: 12,
            marginBottom: 24
          }}>
            <div>
              <h4 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700 }}>Return Summary</h4>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>
                {returnItems.filter(item => item.selected).length} item(s) selected for return
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ef4444' }}>
                LKR {returnItems.reduce((sum, item) => 
                  sum + (item.selected ? item.price * item.returnQuantity : 0), 0
                ).toLocaleString()}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>estimated refund</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              onClick={() => setShowReturnForm(false)}
              style={{
                padding: '12px 24px',
                background: 'rgba(156,163,175,0.2)',
                border: '1px solid rgba(156,163,175,0.3)',
                borderRadius: 12,
                color: 'var(--muted)',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600
              }}
            >
              Cancel
            </button>
            <button
              onClick={submitReturn}
              disabled={!returnItems.some(item => item.selected) || !returnReason.trim()}
              style={{
                padding: '12px 24px',
                background: returnItems.some(item => item.selected) && returnReason.trim() 
                  ? 'rgba(239,68,68,0.3)' 
                  : 'rgba(156,163,175,0.2)',
                border: `1px solid ${returnItems.some(item => item.selected) && returnReason.trim() 
                  ? 'rgba(239,68,68,0.5)' 
                  : 'rgba(156,163,175,0.3)'}`,
                borderRadius: 12,
                color: returnItems.some(item => item.selected) && returnReason.trim() 
                  ? '#ef4444' 
                  : 'var(--muted)',
                cursor: returnItems.some(item => item.selected) && returnReason.trim() 
                  ? 'pointer' 
                  : 'not-allowed',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <FaCheckCircle />
              Submit Return Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReturnManagement;