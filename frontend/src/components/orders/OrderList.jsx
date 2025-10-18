import React, {useState, useEffect} from 'react';
import { FaEye, FaSearch, FaDownload } from 'react-icons/fa';
import { format } from 'date-fns';

// CHANGED: Import the new API functions
import { getAllAdminOrders, updateOrderStatus } from '../../services/api'; 
import OrderStatusBadge from './OrderStatusBadge';

function OrderList({ onOrderSelect }) {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, searchTerm, statusFilter, dateRange]);

  // CHANGED: Fetches all orders from the backend admin endpoint
  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllAdminOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
      alert('Failed to load orders from the server.');
    } finally {
      setLoading(false);
    }
  };

  // UPDATED: Filter logic now uses the correct field names from the backend model
  const filterOrders = () => {
    let filtered = [...orders];

    // Search filter
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(order => 
        order.orderId.toLowerCase().includes(lowercasedTerm) ||
        order.customerInfo.name.toLowerCase().includes(lowercasedTerm) ||
        order.customerInfo.email.toLowerCase().includes(lowercasedTerm)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Date range filter
    if (dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateRange) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        default:
          break;
      }
      // Use 'createdAt' from the backend and parse it into a Date object
      filtered = filtered.filter(order => new Date(order.createdAt) >= filterDate);
    }

    setFilteredOrders(filtered);
  };

  // CHANGED: Updates the status via the backend API
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      // Reload orders from the server to get the latest data
      await loadOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status.');
    }
  };
  
  // --- No changes to styles ---
  const cardStyle = {
    background: 'linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)',
    border: '1px solid var(--card-border)',
    borderRadius: 18,
    padding: 20,
    backdropFilter: 'blur(6px)',
    boxShadow: '0 4px 22px var(--card-glow)'
  };

  if (loading) {
    return (
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ width: 40, height: 40, border: '3px solid var(--card-border)', borderTop: '3px solid var(--accent-1)',
            borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px'
          }} />
          <p style={{ color: 'var(--muted)' }}>Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      {/* Header with Search and Filters (No changes to JSX) */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>All Orders</h2>
          {/* <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.3))', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, color: 'var(--accent-3)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            <FaDownload /> Export Orders
          </button> */}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 14 }} />
            <input type="text" placeholder="Search by Order ID, Customer Name, or Email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '12px 12px 12px 40px', background: 'rgba(17,24,39,0.6)', border: '1px solid var(--card-border)', borderRadius: 12, color: 'var(--text)', fontSize: 14, outline: 'none' }} />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '12px 16px', background: 'rgba(17,24,39,0.6)', border: '1px solid var(--card-border)', borderRadius: 12, color: 'var(--text)', fontSize: 14, outline: 'none' }}>
            <option value="all">All Statuses</option>
            <option value="placed">Placed</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} style={{ padding: '12px 16px', background: 'rgba(17,24,39,0.6)', border: '1px solid var(--card-border)', borderRadius: 12, color: 'var(--text)', fontSize: 14, outline: 'none' }}>
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', minWidth: 900 }}>
          <thead>
            <tr style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'left' }}>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Order ID</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Customer</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Items</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Total</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Status</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Date</th>
              <th style={{ padding: '12px 0', borderBottom: '1px solid rgba(55,65,81,0.6)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              // UPDATED: Use database _id for the key
              <tr key={order._id} style={{ background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                  {/* UPDATED: Display user-friendly orderId */}
                  <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--accent-1)' }}>{order.orderId}</span>
                </td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                  {/* UPDATED: Use customerInfo object from the backend */}
                  <div>
                    <div style={{ fontWeight: 600 }}>{order.customerInfo.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{order.customerInfo.email}</div>
                  </div>
                </td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}><span style={{ fontWeight: 600 }}>LKR {order.total.toLocaleString()}</span></td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}><OrderStatusBadge status={order.status} /></td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                  {/* UPDATED: Use createdAt for the date */}
                  <div style={{ fontSize: 14 }}>{format(new Date(order.createdAt), 'MMM dd, yyyy')}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{format(new Date(order.createdAt), 'HH:mm')}</div>
                </td>
                <td style={{ padding: '16px 0', borderBottom: '1px solid rgba(55,65,81,0.4)' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => onOrderSelect(order)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 8, color: 'var(--accent-1)', cursor: 'pointer' }} title="View Details">
                      <FaEye size={12} />
                    </button>
                    {order.status !== 'delivered' && order.status !== 'cancelled' && (
                      <select value={order.status} 
                        // UPDATED: Pass the database _id to the update function
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)} 
                        style={{ padding: '6px 8px', background: 'rgba(17,24,39,0.8)', border: '1px solid var(--card-border)', borderRadius: 6, color: 'var(--text)', fontSize: 12, cursor: 'pointer' }}
                      >
                        <option value="placed">Placed</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredOrders.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <p style={{ color: 'var(--muted)', fontSize: 16 }}>
              {searchTerm || statusFilter !== 'all' || dateRange !== 'all' ? 'No orders found matching your filters.' : 'No orders found.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderList;