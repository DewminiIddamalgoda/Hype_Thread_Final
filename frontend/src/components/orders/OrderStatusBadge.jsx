import React from 'react';

function OrderStatusBadge({ status }) {
  const statusConfig = {
    placed: {
      bg: 'rgba(168,85,247,0.15)',
      fg: '#a78bfa',
      glow: 'rgba(168,85,247,0.45)',
      label: 'Placed'
    },
    confirmed: {
      bg: 'rgba(59,130,246,0.15)',
      fg: '#60a5fa',
      glow: 'rgba(59,130,246,0.45)',
      label: 'Confirmed'
    },
    processing: {
      bg: 'rgba(250,204,21,0.15)',
      fg: '#fbbf24',
      glow: 'rgba(250,204,21,0.45)',
      label: 'Processing'
    },
    shipped: {
      bg: 'rgba(34,197,94,0.15)',
      fg: '#22c55e',
      glow: 'rgba(34,197,94,0.45)',
      label: 'Shipped'
    },
    delivered: {
      bg: 'rgba(16,185,129,0.15)',
      fg: '#10b981',
      glow: 'rgba(16,185,129,0.45)',
      label: 'Delivered'
    },
    cancelled: {
      bg: 'rgba(239,68,68,0.15)',
      fg: '#ef4444',
      glow: 'rgba(239,68,68,0.45)',
      label: 'Cancelled'
    }
  };

  const config = statusConfig[status] || {
    bg: 'rgba(156,163,175,0.15)',
    fg: '#9ca3af',
    glow: 'rgba(156,163,175,0.45)',
    label: status
  };

  return (
    <span
      style={{
        padding: '6px 12px',
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 800,
        background: config.bg,
        color: config.fg,
        border: `1px solid ${config.fg}33`,
        boxShadow: `0 0 14px ${config.glow}`,
        '--glow': config.glow,
        animation: 'badgePulse 2.2s ease-in-out infinite',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}
    >
      {config.label}
    </span>
  );
}

export default OrderStatusBadge;