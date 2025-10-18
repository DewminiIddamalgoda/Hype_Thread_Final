import React, { useState, useEffect } from 'react';
import OrderList from './orders/OrderList';
import OrderDetails from './orders/OrderDetails';
import CartManagement from './cart/CartManagement';
import ReturnManagement from './returns/ReturnManagement';
import OrderTracking from './orders/OrderTracking';
import Nav from '../NavBar_Dev';
import { FaShoppingCart, FaClipboardList, FaUndoAlt, FaSearch, FaPlus } from 'react-icons/fa';

function OrderManagement() {
  const [activeTab, setActiveTab] = useState('orders');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const tabs = [
    { id: 'orders', label: 'All Orders', icon: <FaClipboardList />, count: '245' },
    { id: 'cart', label: 'Cart Management', icon: <FaShoppingCart />, count: '12' },
    { id: 'tracking', label: 'Order Tracking', icon: <FaSearch />, count: null },
    { id: 'returns', label: 'Returns & Modifications', icon: <FaUndoAlt />, count: '8' }
  ];

  const handleOrderSelect = (order) => {
    setSelectedOrder(order);
    setActiveTab('details');
  };

  const handleBackToOrders = () => {
    setSelectedOrder(null);
    setActiveTab('orders');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <OrderList onOrderSelect={handleOrderSelect} />;
      case 'details':
        return <OrderDetails order={selectedOrder} onBack={handleBackToOrders} />;
      case 'cart':
        return <CartManagement />;
      case 'tracking':
        return <OrderTracking />;
      case 'returns':
        return <ReturnManagement />;
      default:
        return <OrderList onOrderSelect={handleOrderSelect} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Nav />
      {/* Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        :root {
          --bg-0: #0a0f1e;
          --bg-1: #0b1329;
          --bg-2: #0f172a;
          --card-border: rgba(99,102,241,0.25);
          --card-glow: rgba(99,102,241,0.25);
          --muted: #9ca3af;
          --text: #e5e7eb;
          --accent-1: #60a5fa;
          --accent-2: #a78bfa;
          --accent-3: #10b981;
        }
        * { box-sizing: border-box; }
        body { margin: 0; }
        @keyframes pulseLine {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 1; }
        }
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 10px var(--glow); }
          50% { box-shadow: 0 0 20px var(--glow); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          marginLeft: '250px',
          padding: '28px 28px 36px',
          minHeight: '100vh',
          color: 'var(--text)',
          fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial',
          background: `
            radial-gradient(1200px 600px at 10% -10%, rgba(59,130,246,0.10), transparent 60%),
            radial-gradient(1200px 600px at 100% 0%, rgba(168,85,247,0.10), transparent 60%),
            radial-gradient(900px 450px at 50% 100%, rgba(16,185,129,0.08), transparent 60%),
            linear-gradient(180deg, var(--bg-0) 0%, var(--bg-1) 45%, var(--bg-2) 100%)
          `
        }}
      >
        {/* Animated top sweep */}
        <div
          style={{
            height: 3,
            width: '100%',
            background: 'linear-gradient(90deg, rgba(59,130,246,0), rgba(59,130,246,0.7), rgba(16,185,129,0.7), rgba(168,85,247,0.7), rgba(59,130,246,0))',
            boxShadow: '0 0 18px rgba(168,85,247,0.35)',
            marginBottom: 18,
            animation: 'pulseLine 3.5s ease-in-out infinite',
            borderRadius: 999
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <h1
              style={{
                margin: '0 0 6px 0',
                letterSpacing: '.4px',
                fontSize: 34,
                lineHeight: 1.1,
                fontWeight: 800,
                background: 'linear-gradient(90deg, #93c5fd, #fff, #c4b5fd)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'white',
                textShadow: '0 0 10px rgba(99,102,241,0.25)'
              }}
            >
              Order Management System
            </h1>
            <span style={{ color: 'var(--muted)' }}>· comprehensive order handling</span>
          </div>
        </div>

        {/* Tab Navigation */}
        {activeTab !== 'details' && (
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginBottom: 24,
              background: 'linear-gradient(180deg, rgba(11,18,32,0.6) 0%, rgba(17,24,39,0.8) 100%)',
              border: '1px solid var(--card-border)',
              borderRadius: 16,
              padding: 8,
              backdropFilter: 'blur(12px)'
            }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 20px',
                  background: activeTab === tab.id 
                    ? 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(168,85,247,0.2))'
                    : 'transparent',
                  border: activeTab === tab.id ? '1px solid rgba(59,130,246,0.3)' : 'none',
                  borderRadius: 12,
                  color: activeTab === tab.id ? 'var(--accent-1)' : 'var(--muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  fontSize: 14,
                  boxShadow: activeTab === tab.id ? '0 0 20px rgba(59,130,246,0.15)' : 'none'
                }}
                onMouseOver={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.color = 'var(--text)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }
                }}
                onMouseOut={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.color = 'var(--muted)';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <span style={{ fontSize: 16 }}>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.count && (
                  <span
                    style={{
                      background: 'rgba(16,185,129,0.15)',
                      color: '#10b981',
                      padding: '2px 8px',
                      borderRadius: 12,
                      fontSize: 12,
                      fontWeight: 700
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Content Area */}
        <div style={{ animation: 'fadeIn 0.5s ease-in-out' }}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default OrderManagement;