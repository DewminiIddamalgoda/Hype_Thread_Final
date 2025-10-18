// import React from "react";
// import { Link } from "react-router-dom";
// import Nav from "../adminNav/adminNav";
// import { FaTachometerAlt, FaListUl, FaPlusCircle, FaChartLine } from "react-icons/fa";

// export default function SupplierHub() {
//   return (
//     <div style={{ display: "flex" }}>
//       <Nav />
//       <main
//         style={{
//           flex: 1,
//           marginLeft: 250,
//           padding: 24,
//           background: "#0f172a",
//           minHeight: "100vh",
//           color: "white",
//           fontFamily:
//             "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
//         }}
//       >
//         <h1 style={{ marginTop: 0 }}>Supplier Management</h1>
//         <p style={{ opacity: 0.8, marginTop: -6, marginBottom: 18 }}>
//           Choose an action below.
//         </p>

//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//             gap: 16,
//           }}
//         >
//           <Tile to="/supplier/home" icon={<FaTachometerAlt />} title="Supplier Dashboard" subtitle="KPIs & quick glance" />
//           <Tile to="/suppliers/list" icon={<FaListUl />} title="Manage Suppliers" subtitle="View, search, edit, delete" />
//           <Tile to="/supplier/add" icon={<FaPlusCircle />} title="Add Supplier" subtitle="Create a new supplier" />
//           <Tile to="/supplier/analytics" icon={<FaChartLine />} title="Supplier Analytics" subtitle="Top suppliers & trends" />
//         </div>
//       </main>
//     </div>
//   );
// }

// function Tile({ to, icon, title, subtitle }) {
//   return (
//     <Link
//       to={to}
//       style={{
//         textDecoration: "none",
//         color: "inherit",
//         background: "#111827",
//         border: "1px solid #1f2937",
//         borderRadius: 16,
//         padding: 18,
//         display: "flex",
//         gap: 14,
//         alignItems: "center",
//         transition: "transform .12s ease, box-shadow .12s ease, background .12s ease",
//       }}
//       onMouseOver={(e) => {
//         e.currentTarget.style.transform = "translateY(-2px)";
//         e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.25)";
//         e.currentTarget.style.background = "#0f172a";
//       }}
//       onMouseOut={(e) => {
//         e.currentTarget.style.transform = "translateY(0)";
//         e.currentTarget.style.boxShadow = "none";
//         e.currentTarget.style.background = "#111827";
//       }}
//     >
//       <div style={{ fontSize: 26, minWidth: 34, textAlign: "center", opacity: 0.95 }}>
//         {icon}
//       </div>
//       <div>
//         <div style={{ fontWeight: 800 }}>{title}</div>
//         <div style={{ fontSize: 13, opacity: 0.8 }}>{subtitle}</div>
//       </div>
//     </Link>
//   );
// }







// import React from "react";
// import { Link } from "react-router-dom";
// import Nav from "../adminNav/adminNav";
// import {
//   FaTachometerAlt,
//   FaListUl,
//   FaPlusCircle,
//   FaChartLine,
//   FaUsers,
// } from "react-icons/fa";
// import { motion } from "framer-motion";

// export default function SupplierHub() {
//   return (
//     <div style={{ display: "flex" }}>
//       <Nav />
//       <main
//         style={{
//           flex: 1,
//           marginLeft: 250,
//           padding: "32px 28px",
//           background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
//           minHeight: "100vh",
//           color: "white",
//           fontFamily:
//             "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
//         }}
//       >
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <h1 style={{ marginTop: 0, fontSize: 34, fontWeight: 800 }}>
//             Supplier Management
//           </h1>
//           <p style={{ opacity: 0.85, marginTop: -6, marginBottom: 24 }}>
//             Track, analyze, and manage your suppliers with ease.
//           </p>
//         </motion.div>

       
//         {/* Action Tiles */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
//             gap: 20,
//           }}
//         >
//           <Tile
//             to="/supplier/home"
//             icon={<FaTachometerAlt />}
//             title="Supplier Dashboard"
//             subtitle="KPIs & quick glance"
//             gradient="linear-gradient(135deg, #3b82f6, #2563eb)"
//           />
//           <Tile
//             to="/suppliers/list"
//             icon={<FaListUl />}
//             title="Manage Suppliers"
//             subtitle="View, search, edit, delete"
//             gradient="linear-gradient(135deg, #10b981, #059669)"
//           />
//           <Tile
//             to="/supplier/add"
//             icon={<FaPlusCircle />}
//             title="Add Supplier"
//             subtitle="Create a new supplier"
//             gradient="linear-gradient(135deg, #f59e0b, #d97706)"
//           />
//           <Tile
//             to="/supplier/analytics"
//             icon={<FaChartLine />}
//             title="Supplier Analytics"
//             subtitle="Top suppliers & trends"
//             gradient="linear-gradient(135deg, #ec4899, #db2777)"
//           />
//           <Tile
//             to="/supplier/community"
//             icon={<FaUsers />}
//             title="Supplier Community"
//             subtitle="Collaborate & share updates"
//             gradient="linear-gradient(135deg, #8b5cf6, #7c3aed)"
//           />
//         </div>
//       </main>
//     </div>
//   );
// }

// /* Tile Component */
// function Tile({ to, icon, title, subtitle, gradient }) {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.04 }}
//       whileTap={{ scale: 0.97 }}
//       transition={{ type: "spring", stiffness: 200 }}
//     >
//       <Link
//         to={to}
//         style={{
//           textDecoration: "none",
//           color: "inherit",
//           background: gradient,
//           borderRadius: 18,
//           padding: "20px 22px",
//           display: "flex",
//           gap: 14,
//           alignItems: "center",
//           boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
//         }}
//       >
//         <div style={{ fontSize: 30, minWidth: 38, textAlign: "center" }}>
//           {icon}
//         </div>
//         <div>
//           <div style={{ fontWeight: 800, fontSize: 16 }}>{title}</div>
//           <div style={{ fontSize: 13, opacity: 0.9 }}>{subtitle}</div>
//         </div>
//       </Link>
//     </motion.div>
//   );
// }

// /* Stat Card Component */
// function StatCard({ label, value, color }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//       style={{
//         background: "#1e293b",
//         border: `1px solid ${color}`,
//         borderRadius: 14,
//         padding: "16px 18px",
//         textAlign: "center",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//       }}
//     >
//       <div style={{ fontSize: 20, fontWeight: 800, color }}>{value}</div>
//       <div style={{ fontSize: 13, opacity: 0.85 }}>{label}</div>
//     </motion.div>
//   );
// }





import React from "react";
import { Link } from "react-router-dom";
import Nav from "../adminNav/adminNav";
import {
  FaTachometerAlt,
  FaListUl,
  FaPlusCircle,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function SupplierHub() {
  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <main
        style={{
          flex: 1,
          marginLeft: 250,
          padding: "40px 32px",
          background: "linear-gradient(135deg, #0a0f1e 0%, #111827 100%)",
          minHeight: "100vh",
          color: "white",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 40 }}
        >
          <h1
            style={{
              marginTop: 0,
              fontSize: 38,
              fontWeight: 800,
              display: "inline-block",
              position: "relative",
              color: "white"
            }}
          >
            Supplier Management
          </h1>
          <p style={{ opacity: 0.8, marginTop: 8, fontSize: 16 }}>
            A central hub to manage suppliers, analyze performance, and
            collaborate effectively.
          </p>
        </motion.div>

        {/* Action Tiles */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 32,
          }}
        >
          <Tile
            to="/supplier/home"
            icon={<FaTachometerAlt />}
            title="Supplier Dashboard"
            description="Get a complete overview of supplier performance, pending tasks, and KPIs in one place."
          />
          <Tile
            to="/suppliers/list"
            icon={<FaListUl />}
            title="Manage Suppliers"
            description="Browse all suppliers, search, edit their profiles, or remove inactive ones easily."
          />
          <Tile
            to="/supplier/add"
            icon={<FaPlusCircle />}
            title="Add Supplier"
            description="Onboard a new supplier quickly with essential details and category classification."
          />
          <Tile
            to="/supplier/analytics"
            icon={<FaChartLine />}
            title="Supplier Analytics"
            description="Visualize trends, supplier performance metrics, and identify top contributors."
          />
          <Tile
            to="/supplier/community"
            icon={<FaUsers />}
            title="Supplier Community"
            description="Engage in discussions, share updates, and collaborate with the supplier network."
          />
        </div>
      </main>
    </div>
  );
}

/* Dark Themed Tile Component */
function Tile({ to, icon, title, description }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 220 }}
      style={{
        borderRadius: 20,
        background: "#1e293b", // Solid dark theme
        border: "1px solid rgba(255,255,255,0.08)",
        padding: "28px 30px",
        minHeight: 180,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Link
        to={to}
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        {/* Icon */}
        <div
          style={{
            fontSize: 40,
            width: 64,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "14px",
            background: "#111827",
            marginBottom: 16,
            color: "#60a5fa",
            boxShadow: "inset 0 0 12px rgba(96,165,250,0.25)",
          }}
        >
          {icon}
        </div>

        {/* Text */}
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 700 }}>
            {title}
          </h3>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.75)" }}>
            {description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
