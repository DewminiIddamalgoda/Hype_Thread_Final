import React from 'react';
import { FaHome, FaShoppingCart, FaUsers, FaBoxOpen, FaTshirt, FaCog, FaChartBar } from 'react-icons/fa';

function AdminNav() {
  const navItems = [
    { icon: <FaHome />, label: 'Dashboard', href: '/', active: false },
    { icon: <FaShoppingCart />, label: 'Orders', href: '/orders', active: true },
    { icon: <FaUsers />, label: 'Customers', href: '/customers', active: false },
    { icon: <FaTshirt />, label: 'Products', href: '/products', active: false },
    { icon: <FaBoxOpen />, label: 'Inventory', href: '/inventory', active: false },
    { icon: <FaChartBar />, label: 'Analytics', href: '/analytics', active: false },
    { icon: <FaCog />, label: 'Settings', href: '/settings', active: false },
  ];

  return (
    <nav
      className="fixed left-0 top-0 h-full w-64 z-50"
      style={{
        background:
          "radial-gradient(900px 500px at 0% 0%, rgba(59,130,246,0.08), transparent 60%), linear-gradient(180deg, rgba(6,10,25,0.98) 0%, rgba(12,18,40,0.98) 100%)",
        borderRight: "1px solid rgba(99,102,241,0.25)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
        color: "#ffffff",
      }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
               style={{
                 background: "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(59,130,246,0.9))",
                 boxShadow: "0 8px 20px rgba(59,130,246,0.25)",
               }}>
            <FaTshirt className="text-white text-sm" />
          </div>
          <h2 className="text-xl font-extrabold" style={{ color: "#ffffff", textShadow: "0 0 10px rgba(99,102,241,0.25)" }}>
            T-Shirt Hub
          </h2>
        </div>

        <ul className="space-y-2">
          {navItems.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150"
                style={{
                  color: item.active ? "#ffffff" : "#dbe2ee",
                  background: item.active ? "rgba(99,102,241,0.12)" : "transparent",
                  borderLeft: item.active ? "3px solid rgba(99,102,241,0.85)" : "3px solid transparent",
                  boxShadow: item.active ? "0 6px 16px rgba(99,102,241,0.15) inset" : "none",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = "#ffffff";
                  if (!item.active) {
                    e.currentTarget.style.background = "rgba(99,102,241,0.12)";
                    e.currentTarget.style.borderLeft = "3px solid rgba(99,102,241,0.55)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(99,102,241,0.15)";
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = item.active ? "#ffffff" : "#dbe2ee";
                  e.currentTarget.style.background = item.active ? "rgba(99,102,241,0.12)" : "transparent";
                  e.currentTarget.style.borderLeft = item.active
                    ? "3px solid rgba(99,102,241,0.85)"
                    : "3px solid transparent";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                onFocus={(e) => {
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.35)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default AdminNav;