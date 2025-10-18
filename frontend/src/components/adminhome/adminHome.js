import React from "react";
import Nav from "../adminNav/adminNav";
import {
  FaPlus,
  FaShoppingCart,
  FaUsers,
  FaDollarSign,
  FaBoxOpen,
  FaTshirt,
} from "react-icons/fa";

function AdminHome() {
  return (
    <div style={{ display: "flex" }}>
      {/* Import Inter font once (safe to keep; ideally also add to index.html <head>) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        :root{
          --bg-0:#0a0f1e;
          --bg-1:#0b1329;
          --bg-2:#0f172a;
          --card-border: rgba(99,102,241,0.25);
          --card-glow: rgba(99,102,241,0.25);
          --muted:#9ca3af;
          --text:#e5e7eb;
          --accent-1:#60a5fa;
          --accent-2:#a78bfa;
          --accent-3:#10b981;
        }
        *{ box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      {/* Sidebar */}
      <Nav />

      {/* Main content */}
      <main
        style={{
          flex: 1,
          marginLeft: 250, // keep in sync with sidebar width
          padding: "28px 28px 36px",
          minHeight: "100vh",
          color: "var(--text)",
          fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial, 'Apple Color Emoji','Segoe UI Emoji'",
          background:
            "radial-gradient(1200px 600px at 10% -10%, rgba(59,130,246,0.10), transparent 60%), radial-gradient(1200px 600px at 100% 0%, rgba(168,85,247,0.10), transparent 60%), radial-gradient(900px 450px at 50% 100%, rgba(16,185,129,0.08), transparent 60%), linear-gradient(180deg, var(--bg-0) 0%, var(--bg-1) 45%, var(--bg-2) 100%)",
        }}
      >
        {/* animated top sweep */}
        <div
          style={{
            height: 3,
            width: "100%",
            background:
              "linear-gradient(90deg, rgba(59,130,246,0), rgba(59,130,246,0.7), rgba(16,185,129,0.7), rgba(168,85,247,0.7), rgba(59,130,246,0))",
            boxShadow: "0 0 18px rgba(168,85,247,0.35)",
            marginBottom: 18,
            animation: "pulseLine 3.5s ease-in-out infinite",
            borderRadius: 999,
          }}
        />
        <style>{`
          @keyframes pulseLine { 0%,100% { opacity: .45 } 50% { opacity: 1 } }
          @keyframes badgePulse {
            0%,100% { box-shadow: 0 0 10px var(--glow); }
            50% { box-shadow: 0 0 20px var(--glow); }
          }
        `}</style>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <h1
            style={{
              margin: "0 0 6px 0",
              letterSpacing: ".4px",
              fontSize: 34,
              lineHeight: 1.1,
              fontWeight: 800,
              background: "linear-gradient(90deg, #93c5fd, #fff, #c4b5fd)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              textShadow: "0 0 10px rgba(99,102,241,0.25)",
            }}
          >
            Dashboard Home
          </h1>
          <span style={{ color: "var(--muted)" }}>· overview</span>
        </div>

        {/* KPI Cards */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
            marginTop: 14,
          }}
        >
          <KpiCard
            title="Today’s Orders"
            value="128"
            delta="+12% vs yesterday"
            icon={<FaShoppingCart />}
            accent="rgba(59,130,246,0.55)"
          />
          <KpiCard
            title="Revenue (LKR)"
            value="1,945,320"
            delta="+8% this week"
            icon={<FaDollarSign />}
            accent="rgba(34,197,94,0.55)"
          />
          <KpiCard
            title="Active Customers"
            value="3,241"
            delta="+3% this month"
            icon={<FaUsers />}
            accent="rgba(250,204,21,0.55)"
          />
          <KpiCard
            title="Items in Inventory"
            value="14,592"
            delta="+420 restocked"
            icon={<FaBoxOpen />}
            accent="rgba(168,85,247,0.55)"
          />
        </section>

        {/* Two-column layout */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 16,
            marginTop: 22,
          }}
        >
          {/* Recent Orders */}
          <div style={card}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <h3 style={{ margin: 0, fontWeight: 700, letterSpacing: ".2px" }}>
                Recent Orders
              </h3>
              <a
                href="/orders"
                style={{
                  color: "var(--accent-1)",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                View all
              </a>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "separate",
                  borderSpacing: 0,
                  minWidth: 640,
                }}
              >
                <thead>
                  <tr style={{ color: "#a1a1aa", fontSize: 13, textAlign: "left" }}>
                    <th style={th}>Order ID</th>
                    <th style={th}>Customer</th>
                    <th style={th}>Items</th>
                    <th style={th}>Total (LKR)</th>
                    <th style={th}>Status</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: 14 }}>
                  {[
                    { id: "#HT-10492", name: "I. Perera", items: 3, total: "12,450", status: "Paid" },
                    { id: "#HT-10491", name: "K. Fernando", items: 1, total: "3,200", status: "Pending" },
                    { id: "#HT-10490", name: "D. Silva", items: 2, total: "7,950", status: "Refund" },
                    { id: "#HT-10489", name: "M. Weerasinghe", items: 6, total: "28,400", status: "Paid" },
                  ].map((o, i) => (
                    <tr
                      key={o.id}
                      style={{
                        background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                        transition: "background .2s ease",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.background = "rgba(255,255,255,0.055)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.background =
                          i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent")
                      }
                    >
                      <td style={td}>{o.id}</td>
                      <td style={td}>{o.name}</td>
                      <td style={td}>{o.items}</td>
                      <td style={td}>{o.total}</td>
                      <td style={td}>
                        <StatusBadge status={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ ...card, display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ margin: 0, fontWeight: 700, letterSpacing: ".2px" }}>Quick Actions</h3>
            <QuickButton href="/product-catalog" icon={<FaPlus />} label="Add New Product" />
            <QuickButton href="/customization" icon={<FaTshirt />} label="T shirt customization requests" />
            <QuickButton href="/payments" icon={<FaDollarSign />} label="Verify Payments" />
            <QuickButton href="/admin-management" icon={<FaUsers />} label="Add Admin / Roles" />
            <QuickButton href="/user-management" icon={<FaUsers />} label="manage users " />
          </div>
        </section>
      </main>
    </div>
  );
}

/* ----- Subcomponents ----- */

function KpiCard({ title, value, delta, icon, accent = "rgba(99,102,241,0.55)" }) {
  return (
    <div
      style={{
        ...card,
        position: "relative",
        overflow: "hidden",
        border: `1px solid ${accent}`,
        background: "linear-gradient(145deg, rgba(17,24,39,0.9), rgba(31,41,55,0.85))",
        boxShadow: `0 0 20px ${accent.replace("0.55", "0.3")}`,
        transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
        transition: "all 0.28s ease",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform =
          "perspective(800px) rotateX(3.5deg) rotateY(-3.5deg) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 0 35px ${accent}`;
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform =
          "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
        e.currentTarget.style.boxShadow = `0 0 20px ${accent.replace("0.55", "0.3")}`;
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -8,
          top: -8,
          opacity: 0.15,
          fontSize: 84,
          transform: "rotate(-8deg)",
        }}
      >
        {icon}
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, fontWeight: 600 }}>{title}</p>
      <p style={{ fontSize: 30, fontWeight: 800, marginTop: 6, letterSpacing: ".3px" }}>{value}</p>
      <p style={{ fontSize: 12, color: "var(--accent-3)", marginTop: 4, fontWeight: 700 }}>
        {delta}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  const s =
    {
      Paid: { bg: "rgba(16,185,129,0.15)", fg: "#10b981", glow: "rgba(16,185,129,0.45)" },
      Pending: { bg: "rgba(250,204,21,0.15)", fg: "#fbbf24", glow: "rgba(250,204,21,0.45)" },
      Refund: { bg: "rgba(239,68,68,0.15)", fg: "#ef4444", glow: "rgba(239,68,68,0.45)" },
    }[status] || { bg: "#374151", fg: "#e5e7eb", glow: "rgba(229,231,235,0.35)" };

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 800,
        background: s.bg,
        color: s.fg,
        border: `1px solid ${s.fg}33`,
        boxShadow: `0 0 14px ${s.glow}`,
        "--glow": s.glow,
        animation: "badgePulse 2.2s ease-in-out infinite",
      }}
    >
      {status}
    </span>
  );
}

function QuickButton({ href, icon, label }) {
  return (
    <a
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "14px 16px",
        background: "linear-gradient(135deg, rgba(17,24,39,0.6), rgba(55,65,81,0.7))",
        border: "1px solid var(--card-border)",
        borderRadius: 16,
        color: "white",
        textDecoration: "none",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 22px var(--card-glow)",
        transition: "all .24s ease",
        fontWeight: 700,
        letterSpacing: ".2px",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(135deg, rgba(55,65,81,0.85), rgba(99,102,241,0.85))";
        e.currentTarget.style.transform = "translateY(-3px) scale(1.03)";
        e.currentTarget.style.boxShadow = "0 12px 34px rgba(99,102,241,0.35)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(135deg, rgba(17,24,39,0.6), rgba(55,65,81,0.7))";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 22px var(--card-glow)";
      }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span>
      <span>{label}</span>
    </a>
  );
}

/* ----- Shared styles ----- */
const card = {
  background: "linear-gradient(180deg, rgba(11,18,32,0.8) 0%, rgba(17,24,39,0.92) 100%)",
  border: "1px solid var(--card-border)",
  borderRadius: 18,
  padding: 16,
  backdropFilter: "blur(6px)",
};

const td = {
  padding: "12px 0",
  borderBottom: "1px solid rgba(55,65,81,0.8)",
};
const th = { padding: "10px 0", borderBottom: "1px solid rgba(55,65,81,0.9)" };

export default AdminHome;