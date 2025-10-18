// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_BASE = import.meta?.env?.VITE_API_BASE_URL || process.env.REACT_APP_API_URL || "http://localhost:5000";

// export default function SupplierProfile() {
//   const [supplier, setSupplier] = useState(null);
//   const [error, setError] = useState("");

//   function getToken() {
//     return localStorage.getItem("supplierToken") || sessionStorage.getItem("supplierToken");
//   }

//   useEffect(() => {
//     (async () => {
//       const token = getToken();
//       if (!token) {
//         window.location.href = "/supplierlogin";
//         return;
//       }
//       try {
//         const res = await axios.get(`${API_BASE}/Suppliers/me`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res?.data?.success) throw new Error("Failed to load profile");
//         setSupplier(res.data.supplier);
//       } catch (e) {
//         setError(e?.response?.data?.message || e.message);
//       }
//     })();
//   }, []);

//   if (error) {
//     return (
//       <div style={{ padding: 24 }}>
//         <h2>Supplier Profile</h2>
//         <p style={{ color: "crimson" }}>{error}</p>
//       </div>
//     );
//   }

//   if (!supplier) {
//     return (
//       <div style={{ padding: 24 }}>
//         <h2>Supplier Profile</h2>
//         <p>Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 24, fontFamily: "Inter, sans-serif" }}>
//       <h2 style={{ marginBottom: 16 }}>Welcome, {supplier.name}</h2>
//       <div style={{
//         display: "grid", gap: 12, maxWidth: 600, padding: 16,
//         border: "1px solid #e5e7eb", borderRadius: 12, background: "#fff"
//       }}>
//         <Row label="Name" value={supplier.name} />
//         <Row label="Email" value={supplier.email || "-"} />
//         <Row label="Mobile" value={supplier.phone || "-"} />
//         <Row label="Company" value={supplier.company || "-"} />
//         <Row label="Address" value={supplier.address || "-"} />
//         <Row label="Categories" value={(supplier.categories || []).join(", ") || "-"} />
//         <Row label="Total Orders" value={supplier.totalOrders ?? 0} />
//         <Row label="Last Order" value={supplier.lastOrderDate ? new Date(supplier.lastOrderDate).toLocaleString() : "-"} />
//       </div>

//       <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
//         {supplier._id && (
//           <a href={`/supplierS/${supplier._id}`} style={btn}>Edit Profile</a>
//         )}
//         <a href="/supplier/home" style={btn}>Go to Supplier Home</a>
//       </div>
//     </div>
//   );
// }

// function Row({ label, value }) {
//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 12 }}>
//       <div style={{ color: "#64748b" }}>{label}</div>
//       <div style={{ fontWeight: 600 }}>{String(value)}</div>
//     </div>
//   );
// }

// const btn = {
//   padding: "10px 14px",
//   borderRadius: 10,
//   background: "linear-gradient(135deg,#3b82f6,#2563eb)",
//   color: "#fff",
//   fontWeight: 700,
//   textDecoration: "none",
// };



// //improved code
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_BASE =
//   import.meta?.env?.VITE_API_BASE_URL ||
//   process.env.REACT_APP_API_URL ||
//   "http://localhost:5000";

// export default function SupplierProfile() {
//   const [supplier, setSupplier] = useState(null);
//   const [error, setError] = useState("");

//   function getToken() {
//     return (
//       localStorage.getItem("supplierToken") ||
//       sessionStorage.getItem("supplierToken")
//     );
//   }

//   useEffect(() => {
//     (async () => {
//       const token = getToken();
//       if (!token) {
//         window.location.href = "/supplierlogin";
//         return;
//       }
//       try {
//         const res = await axios.get(`${API_BASE}/Suppliers/me`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res?.data?.success) throw new Error("Failed to load profile");
//         setSupplier(res.data.supplier);
//       } catch (e) {
//         setError(e?.response?.data?.message || e.message);
//       }
//     })();
//   }, []);

//   if (error) {
//     return (
//       <div style={container}>
//         <div style={card}>
//           <h2 style={heading}>Supplier Profile</h2>
//           <p style={{ color: "#f87171" }}>{error}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!supplier) {
//     return (
//       <div style={container}>
//         <div style={card}>
//           <h2 style={heading}>Supplier Profile</h2>
//           <p>Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div style={container}>
//       <div style={card}>
//         <h2 style={heading}>Welcome, {supplier.name}</h2>
//         <p style={subtitle}>Here’s an overview of your account details</p>

//         <div style={grid}>
//           <Row label="Name" value={supplier.name} />
//           <Row label="Email" value={supplier.email || "-"} />
//           <Row label="Mobile" value={supplier.phone || "-"} />
//           <Row label="Company" value={supplier.company || "-"} />
//           <Row label="Address" value={supplier.address || "-"} />
//           <Row
//             label="Categories"
//             value={(supplier.categories || []).join(", ") || "-"}
//           />
//           <Row label="Total Orders" value={supplier.totalOrders ?? 0} />
//           <Row
//             label="Last Order"
//             value={
//               supplier.lastOrderDate
//                 ? new Date(supplier.lastOrderDate).toLocaleString()
//                 : "-"
//             }
//           />
//         </div>

//         <div style={actions}>
//           {supplier._id && (
//             <a href={`/supplierS/${supplier._id}`} style={btnPrimary}>
//               ✏️ Edit Profile
//             </a>
//           )}
//           <a href="/supplier/home" style={btnSecondary}>
//             🏠 Go to Supplier Home
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Row({ label, value }) {
//   return (
//     <div style={row}>
//       <span style={rowLabel}>{label}</span>
//       <span style={rowValue}>{String(value)}</span>
//     </div>
//   );
// }

// /* ====== Styles ====== */
// const container = {
//   minHeight: "100vh",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
//   fontFamily: "Inter, sans-serif",
//   padding: 24,
// };

// const card = {
//   width: "100%",
//   maxWidth: 720,
//   padding: "32px 40px",
//   borderRadius: 20,
//   background: "rgba(30,41,59,0.9)", // dark card
//   border: "1px solid rgba(148,163,184,0.2)",
//   boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
//   color: "#f1f5f9",
// };

// const heading = {
//   margin: 0,
//   fontSize: 26,
//   fontWeight: 700,
//   background: "linear-gradient(90deg, #3b82f6, #9333ea)",
//   WebkitBackgroundClip: "text",
//   WebkitTextFillColor: "transparent",
// };

// const subtitle = {
//   fontSize: 14,
//   color: "#94a3b8",
//   margin: "6px 0 20px",
// };

// const grid = {
//   display: "grid",
//   gridTemplateColumns: "1fr 1fr",
//   gap: 18,
//   marginBottom: 24,
// };

// const row = {
//   display: "flex",
//   flexDirection: "column",
//   padding: "12px 14px",
//   borderRadius: 12,
//   background: "rgba(15,23,42,0.8)", // dark row
//   border: "1px solid rgba(148,163,184,0.2)",
// };

// const rowLabel = {
//   fontSize: 12,
//   fontWeight: 500,
//   color: "#94a3b8",
//   marginBottom: 4,
// };

// const rowValue = {
//   fontSize: 15,
//   fontWeight: 600,
//   color: "#f8fafc",
// };

// const actions = {
//   display: "flex",
//   gap: 14,
//   marginTop: 8,
// };

// const btnBase = {
//   flex: 1,
//   padding: "12px 16px",
//   borderRadius: 12,
//   fontSize: 15,
//   fontWeight: 600,
//   textAlign: "center",
//   textDecoration: "none",
//   transition: "0.2s all",
// };

// const btnPrimary = {
//   ...btnBase,
//   background: "linear-gradient(135deg,#3b82f6,#2563eb)",
//   color: "#fff",
//   boxShadow: "0 6px 20px rgba(37,99,235,0.4)",
// };

// const btnSecondary = {
//   ...btnBase,
//   background: "rgba(51,65,85,0.9)",
//   color: "#f1f5f9",
//   border: "1px solid rgba(148,163,184,0.3)",
// };

//working code with Nav bar
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_BASE =
//   import.meta?.env?.VITE_API_BASE_URL ||
//   process.env.REACT_APP_API_URL ||
//   "http://localhost:5000";

// export default function SupplierProfile() {
//   const [supplier, setSupplier] = useState(null);
//   const [error, setError] = useState("");

//   function getToken() {
//     return (
//       localStorage.getItem("supplierToken") ||
//       sessionStorage.getItem("supplierToken")
//     );
//   }

//   function signOut() {
//     localStorage.removeItem("supplierToken");
//     sessionStorage.removeItem("supplierToken");
//     localStorage.removeItem("supplierId");
//     sessionStorage.removeItem("supplierId");
//     localStorage.removeItem("authRole");
//     window.location.href = "/"; // back to landing page
//   }

//   useEffect(() => {
//     (async () => {
//       const token = getToken();
//       if (!token) {
//         window.location.href = "/supplierlogin";
//         return;
//       }
//       try {
//         const res = await axios.get(`${API_BASE}/Suppliers/me`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res?.data?.success) throw new Error("Failed to load profile");
//         setSupplier(res.data.supplier);
//       } catch (e) {
//         setError(e?.response?.data?.message || e.message);
//       }
//     })();
//   }, []);

//   /* ===== Header always visible ===== */
//   const Header = () => (
//     <header style={header}>
//       <h1 style={headerTitle}>Supplier Dashboard</h1>
//       <nav style={nav}>
//         <a href={supplier?._id ? `/supplierS/${supplier._id}/orders` : "#"} style={navLink}>
//           📦 Orders
//         </a>
//         <a href={supplier?._id ? `/supplierS/${supplier._id}/history` : "#"} style={navLink}>
//           📜 History
//         </a>
//         <a href="/supplier/community" style={navLink}>
//           👥 Community
//         </a>
//         <button onClick={signOut} style={signOutBtn}>
//           🚪 Sign Out
//         </button>
//       </nav>
//     </header>
//   );

//   if (error) {
//     return (
//       <div style={container}>
//         <Header />
//         <div style={card}>
//           <h2 style={heading}>Supplier Profile</h2>
//           <p style={{ color: "#f87171" }}>{error}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!supplier) {
//     return (
//       <div style={container}>
//         <Header />
//         <div style={card}>
//           <h2 style={heading}>Supplier Profile</h2>
//           <p>Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div style={container}>
//       <Header />
//       <div style={card}>
//         <h2 style={heading}>Welcome, {supplier.name}</h2>
//         <p style={subtitle}>Here’s an overview of your account details</p>

//         <div style={grid}>
//           <Row label="Name" value={supplier.name} />
//           <Row label="Email" value={supplier.email || "-"} />
//           <Row label="Mobile" value={supplier.phone || "-"} />
//           <Row label="Company" value={supplier.company || "-"} />
//           <Row label="Address" value={supplier.address || "-"} />
//           <Row
//             label="Categories"
//             value={(supplier.categories || []).join(", ") || "-"}
//           />
//           <Row label="Total Orders" value={supplier.totalOrders ?? 0} />
//           <Row
//             label="Last Order"
//             value={
//               supplier.lastOrderDate
//                 ? new Date(supplier.lastOrderDate).toLocaleString()
//                 : "-"
//             }
//           />
//         </div>

//         <div style={actions}>
//           {supplier._id && (
//             <a href={`/supplierS/${supplier._id}`} style={btnPrimary}>
//               ✏️ Edit Profile
//             </a>
//           )}
         
//         </div>
//       </div>
//     </div>
//   );
// }

// function Row({ label, value }) {
//   return (
//     <div style={row}>
//       <span style={rowLabel}>{label}</span>
//       <span style={rowValue}>{String(value)}</span>
//     </div>
//   );
// }

// /* ====== Styles ====== */
// const container = {
//   minHeight: "100vh",
//   background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
//   fontFamily: "Inter, sans-serif",
//   padding: 24,
// };

// /* Header */
// const header = {
//   display: "flex",
//   justifyContent: "space-between",
//   alignItems: "center",
//   marginBottom: 24,
//   padding: "14px 20px",
//   borderRadius: 12,
//   background: "rgba(15,23,42,0.9)",
//   border: "1px solid rgba(148,163,184,0.25)",
// };

// const headerTitle = {
//   margin: 0,
//   fontSize: 20,
//   fontWeight: 700,
//   color: "#f8fafc",
// };

// const nav = {
//   display: "flex",
//   gap: 16,
//   alignItems: "center",
// };

// const navLink = {
//   color: "#e2e8f0",
//   textDecoration: "none",
//   fontSize: 14,
//   fontWeight: 500,
//   padding: "6px 10px",
//   borderRadius: 6,
//   transition: "0.2s",
// };
// navLink[":hover"] = { background: "rgba(59,130,246,0.2)" };

// const signOutBtn = {
//   padding: "6px 12px",
//   borderRadius: 6,
//   border: "none",
//   background: "linear-gradient(135deg,#ef4444,#b91c1c)",
//   color: "#fff",
//   fontWeight: 600,
//   cursor: "pointer",
// };

// /* Existing card styles */
// const card = {
//   width: "100%",
//   maxWidth: 720,
//   padding: "32px 40px",
//   borderRadius: 20,
//   background: "rgba(30,41,59,0.9)", // dark card
//   border: "1px solid rgba(148,163,184,0.2)",
//   boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
//   color: "#f1f5f9",
// };

// const heading = {
//   margin: 0,
//   fontSize: 26,
//   fontWeight: 700,
//   background: "linear-gradient(90deg, #3b82f6, #9333ea)",
//   WebkitBackgroundClip: "text",
//   WebkitTextFillColor: "transparent",
// };

// const subtitle = {
//   fontSize: 14,
//   color: "#94a3b8",
//   margin: "6px 0 20px",
// };

// const grid = {
//   display: "grid",
//   gridTemplateColumns: "1fr 1fr",
//   gap: 18,
//   marginBottom: 24,
// };

// const row = {
//   display: "flex",
//   flexDirection: "column",
//   padding: "12px 14px",
//   borderRadius: 12,
//   background: "rgba(15,23,42,0.8)", // dark row
//   border: "1px solid rgba(148,163,184,0.2)",
// };

// const rowLabel = {
//   fontSize: 12,
//   fontWeight: 500,
//   color: "#94a3b8",
//   marginBottom: 4,
// };

// const rowValue = {
//   fontSize: 15,
//   fontWeight: 600,
//   color: "#f8fafc",
// };

// const actions = {
//   display: "flex",
//   gap: 14,
//   marginTop: 8,
// };

// const btnBase = {
//   flex: 1,
//   padding: "12px 16px",
//   borderRadius: 12,
//   fontSize: 15,
//   fontWeight: 600,
//   textAlign: "center",
//   textDecoration: "none",
//   transition: "0.2s all",
// };

// const btnPrimary = {
//   ...btnBase,
//   background: "linear-gradient(135deg,#3b82f6,#2563eb)",
//   color: "#fff",
//   boxShadow: "0 6px 20px rgba(37,99,235,0.4)",
// };

// const btnSecondary = {
//   ...btnBase,
//   background: "rgba(51,65,85,0.9)",
//   color: "#f1f5f9",
//   border: "1px solid rgba(148,163,184,0.3)",
// };


import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE =
  import.meta?.env?.VITE_API_BASE_URL ||
  process.env.REACT_APP_API_URL ||
  "http://localhost:5000";

export default function SupplierProfile() {
  const [supplier, setSupplier] = useState(null);
  const [error, setError] = useState("");

  function getToken() {
    return (
      localStorage.getItem("supplierToken") ||
      sessionStorage.getItem("supplierToken")
    );
  }

  function signOut() {
    localStorage.removeItem("supplierToken");
    sessionStorage.removeItem("supplierToken");
    localStorage.removeItem("supplierId");
    sessionStorage.removeItem("supplierId");
    localStorage.removeItem("authRole");
    window.location.href = "/"; // back to landing page
  }

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) {
        window.location.href = "/supplierlogin";
        return;
      }
      try {
        const res = await axios.get(`${API_BASE}/Suppliers/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res?.data?.success) throw new Error("Failed to load profile");
        setSupplier(res.data.supplier);
      } catch (e) {
        setError(e?.response?.data?.message || e.message);
      }
    })();
  }, []);

  /* ===== Header always visible ===== */
  const Header = () => (
    <header style={header}>
      <h1 style={headerTitle}>Supplier Dashboard</h1>
      <nav style={nav}>
        <a href="/supplier/profile"className="nav-link" >
            👤 Profile
        </a>

        <a
          href={supplier?._id ? `/supplierS/${supplier._id}/orders` : "#"}
          className="nav-link"
        >
          📦 Orders
        </a>
        <a
          href={supplier?._id ? `/supplierS/${supplier._id}/history` : "#"}
          className="nav-link"
        >
          📜 History
        </a>
        <a href="/supplierS/community" className="nav-link">
          👥 Community
        </a>
        <button onClick={signOut} style={signOutBtn}>
          🚪 Sign Out
        </button>
      </nav>
    </header>
  );

  if (error) {
    return (
      <div style={container}>
        <Header />
        <div style={card}>
          <h2 style={heading}>Supplier Profile</h2>
          <p style={{ color: "#f87171" }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!supplier) {
    return (
      <div style={container}>
        <Header />
        <div style={card}>
          <h2 style={heading}>Supplier Profile</h2>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={container}>
      <Header />
      <div style={card}>
        <h2 style={heading}>Welcome, {supplier.name}</h2>
        <p style={subtitle}>Here’s an overview of your account details</p>

        <div style={grid}>
          <Row label="Name" value={supplier.name} />
          <Row label="Email" value={supplier.email || "-"} />
          <Row label="Mobile" value={supplier.phone || "-"} />
          <Row label="Company" value={supplier.company || "-"} />
          <Row label="Address" value={supplier.address || "-"} />
          <Row
            label="Categories"
            value={(supplier.categories || []).join(", ") || "-"}
          />
          <Row label="Total Orders" value={supplier.totalOrders ?? 0} />
          <Row
            label="Last Order"
            value={
              supplier.lastOrderDate
                ? new Date(supplier.lastOrderDate).toLocaleString()
                : "-"
            }
          />
        </div>

        <div style={actions}>
          {supplier._id && (
            <a href={`/supplierS/${supplier._id}`} style={btnPrimary}>
              ✏️ Edit Profile
            </a>
          )}
        </div>
      </div>

      {/* ====== Extra CSS for hover effects ====== */}
      <style>{`
        .nav-link {
          position: relative;
          overflow: hidden;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 6px 10px;
          border-radius: 6px;
          transition: all 0.3s ease;
          display: inline-block;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0%;
          height: 2px;
          background: #3b82f6;
          transition: width 0.3s ease;
        }
        .nav-link:hover {
          color: #60a5fa;
          transform: scale(1.05);
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={row}>
      <span style={rowLabel}>{label}</span>
      <span style={rowValue}>{String(value)}</span>
    </div>
  );
}

/* ====== Styles ====== */
const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
  fontFamily: "Inter, sans-serif",
  padding: 24,
};

/* Header */
const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 24,
  padding: "14px 20px",
  borderRadius: 12,
  background: "rgba(15,23,42,0.9)",
  border: "1px solid rgba(148,163,184,0.25)",
};

const headerTitle = {
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  color: "#f8fafc",
};

const nav = {
  display: "flex",
  gap: 16,
  alignItems: "center",
};

const signOutBtn = {
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "linear-gradient(135deg,#ef4444,#b91c1c)",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};

/* Existing card styles */
const card = {
  width: "100%",
  maxWidth: 720,
  padding: "32px 40px",
  borderRadius: 20,
  background: "rgba(30,41,59,0.9)", // dark card
  border: "1px solid rgba(148,163,184,0.2)",
  boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
  color: "#f1f5f9",
};

const heading = {
  margin: 0,
  fontSize: 26,
  fontWeight: 700,
  background: "linear-gradient(90deg, #3b82f6, #9333ea)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitle = {
  fontSize: 14,
  color: "#94a3b8",
  margin: "6px 0 20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 18,
  marginBottom: 24,
};

const row = {
  display: "flex",
  flexDirection: "column",
  padding: "12px 14px",
  borderRadius: 12,
  background: "rgba(15,23,42,0.8)", // dark row
  border: "1px solid rgba(148,163,184,0.2)",
};

const rowLabel = {
  fontSize: 12,
  fontWeight: 500,
  color: "#94a3b8",
  marginBottom: 4,
};

const rowValue = {
  fontSize: 15,
  fontWeight: 600,
  color: "#f8fafc",
};

const actions = {
  display: "flex",
  gap: 14,
  marginTop: 8,
};

const btnBase = {
  flex: 1,
  padding: "12px 16px",
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 600,
  textAlign: "center",
  textDecoration: "none",
  transition: "0.2s all",
};

const btnPrimary = {
  ...btnBase,
  background: "linear-gradient(135deg,#3b82f6,#2563eb)",
  color: "#fff",
  boxShadow: "0 6px 20px rgba(37,99,235,0.4)",
};
