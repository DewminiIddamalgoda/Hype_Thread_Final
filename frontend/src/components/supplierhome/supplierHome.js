

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import logo from "../pictures/logo.png"; // ✅ imported logo
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// import Nav from "../adminNav/adminNav";
// import { listSuppliers, getTopSuppliersApi } from "../../api/suppliers";

// // Chart.js imports
// import { Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// // 📊 Supplier Analysis Graph Component
// const SupplierAnalysisGraph = ({ suppliers }) => {
//   const sorted = [...suppliers]
//     .sort((a, b) => (b.totalOrders || 0) - (a.totalOrders || 0))
//     .slice(0, 5);

//   const data = {
//     labels: sorted.map((s) => s.name),
//     datasets: [
//       {
//         label: "Total Orders",
//         data: sorted.map((s) => s.totalOrders || 0),
//         backgroundColor: "rgba(59, 130, 246, 0.7)",
//         borderColor: "rgba(37, 99, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top", labels: { color: "white" } },
//       title: { display: true, text: "Top 5 Suppliers by Orders", color: "white" },
//     },
//     scales: {
//       x: { ticks: { color: "white" } },
//       y: { ticks: { color: "white" }, beginAtZero: true },
//     },
//   };

//   return (
//     <div style={{ background: "#111827", padding: 20, borderRadius: 16, marginTop: 30 }}>
//       <Bar data={data} options={options} />
//     </div>
//   );
// };

// export default function SupplierHome() {
//   const [count, setCount] = useState(0);
//   const [top, setTop] = useState([]);
//   const [suppliers, setSuppliers] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await listSuppliers();
//         setSuppliers(data?.suppliers || []);
//         setCount(data?.suppliers?.length || 0);
//         const t = await getTopSuppliersApi();
//         setTop(t?.data?.topSuppliers || []);
//       } catch (e) {
//         console.error(e);
//       }
//     })();
//   }, []);

//   // ✅ Filter suppliers
//   const filteredSuppliers = suppliers.filter(
//     (s) =>
//       s.name.toLowerCase().includes(search.toLowerCase()) ||
//       s.company?.toLowerCase().includes(search.toLowerCase()) ||
//       s.email?.toLowerCase().includes(search.toLowerCase())
//   );

//   // ✅ Filter top suppliers
//   const filteredTop = top.filter(
//     (s) =>
//       s.name.toLowerCase().includes(search.toLowerCase()) ||
//       s.company?.toLowerCase().includes(search.toLowerCase()) ||
//       s.email?.toLowerCase().includes(search.toLowerCase())
//   );

//   // ✅ Generate PDF
//   const handleDownloadPDF = () => {
//     const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "A4" });
//     const pageW = doc.internal.pageSize.getWidth();
//     const marginX = 40;

//     // --- HEADER BAND ---
//     doc.setFillColor(15, 23, 42);
//     doc.rect(0, 0, pageW, 90, "F");

//     doc.addImage(logo, "PNG", marginX, 18, 56, 56);

//     doc.setTextColor(255, 255, 255);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(18);
//     doc.text("Hype Thread Pvt Ltd", marginX + 70, 36);

//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     doc.text("Colombo, Sri Lanka | info@hypethread.com | +94 77 123 4567", marginX + 70, 52);

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(20);
//     doc.text("Supplier Report", marginX, 120);

//     doc.setFontSize(10);
//     doc.setTextColor(200);
//     doc.text(`Generated: ${new Date().toLocaleString()}`, marginX, 135);

//     let yPos = 150;

//     // --- TOP SUPPLIERS ---
//     if (filteredTop.length > 0) {
//       doc.setFontSize(12);
//       doc.setTextColor(200, 0, 0);
//       doc.text("🏆 Top Suppliers", marginX, yPos);

//       autoTable(doc, {
//         startY: yPos + 8,
//         head: [["Name", "Company", "Orders"]],
//         body: filteredTop.map((s) => [s.name, s.company || "—", s.totalOrders || 0]),
//         headStyles: { fillColor: [200, 0, 0], textColor: 255 },
//         bodyStyles: { fillColor: [255, 240, 240] },
//         margin: { left: marginX, right: marginX },
//       });

//       yPos = doc.lastAutoTable.finalY + 20;
//     }

//     // --- ALL SUPPLIERS ---
//     const dataToPrint = filteredSuppliers.length > 0 ? filteredSuppliers : suppliers;

//     doc.setFontSize(12);
//     doc.setTextColor(0, 0, 0);
//     doc.text(`${search ? "📋 Filtered Suppliers" : "📋 All Suppliers"}`, marginX, yPos);

//     autoTable(doc, {
//       startY: yPos + 8,
//       head: [["Name", "Email", "Company", "Phone"]],
//       body: dataToPrint.map((s) => [
//         s.name,
//         s.email,
//         s.company || "—",
//         s.phone || "—",
//       ]),
//       headStyles: { fillColor: [59, 130, 246], textColor: 255 },
//       alternateRowStyles: { fillColor: [245, 245, 245] },
//       margin: { left: marginX, right: marginX },
//       didDrawPage: () => {
//         const pageH = doc.internal.pageSize.getHeight();
//         doc.setDrawColor(220);
//         doc.line(marginX, pageH - 40, pageW - marginX, pageH - 40);

//         doc.setFont("helvetica", "normal");
//         doc.setFontSize(9);
//         doc.setTextColor(100);

//         doc.text("Hype Thread • Supplier Report", marginX, pageH - 22);
//         doc.text(`Page ${doc.internal.getNumberOfPages()}`, pageW - marginX, pageH - 22, {
//           align: "right",
//         });
//       },
//     });

//     doc.save("suppliers_report.pdf");
//   };

//   return (
//     <div style={{ display: "flex" }}>
//       <Nav />
//       <div
//         style={{
//           flex: 1,
//           marginLeft: 250,
//           padding: 24,
//           background: "#0f172a",
//           minHeight: "100vh",
//           color: "white",
//           fontFamily: "Inter, sans-serif",
//         }}
//       >
//         {/* Heading + Back Button */}
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: 20,
//           }}
//         >
//           <h1 style={{ margin: 0, fontSize: "2rem" }}>📊 Supplier Dashboard</h1>

//           <button
//             onClick={() => navigate(-1)}
//             style={{
//               background: "transparent",
//               color: "#3b82f6",
//               border: "1px solid #3b82f6",
//               padding: "6px 14px",
//               borderRadius: 8,
//               cursor: "pointer",
//               fontWeight: "600",
//             }}
//           >
//             ⬅ Back
//           </button>
//         </div>

//         {/* Dashboard Cards */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
//             gap: 20,
//             marginTop: 20,
//           }}
//         >
//           <Card
//             title="Total Suppliers"
//             value={count}
//             color="linear-gradient(135deg,#3b82f6,#2563eb)"
//           />
//           <Card
//             title="Top Supplier"
//             value={top?.[0]?.name || "—"}
//             subtitle={`${top?.[0]?.totalOrders ?? 0} orders`}
//             color="linear-gradient(135deg,#10b981,#059669)"
//           />
//         </div>

//         {/* Search + Download */}
//         <section style={{ marginTop: 40 }}>
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               marginBottom: 16,
//             }}
//           >
//             <input
//               type="text"
//               placeholder="🔍 Search suppliers..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               style={{
//                 padding: 8,
//                 borderRadius: 8,
//                 border: "1px solid #374151",
//                 background: "#1e293b",
//                 color: "white",
//                 width: "60%",
//               }}
//             />
//             <button
//               onClick={handleDownloadPDF}
//               style={{
//                 background: "#10b981",
//                 color: "white",
//                 border: "none",
//                 padding: "8px 16px",
//                 borderRadius: 8,
//                 cursor: "pointer",
//                 fontWeight: "600",
//               }}
//             >
//               ⬇ Download PDF
//             </button>
//           </div>

//           {/* Top Suppliers */}
//           <h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>🏆 Top Suppliers</h2>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: 16,
//             }}
//           >
//             {filteredTop.map((s) => (
//               <div
//                 key={s._id}
//                 style={{
//                   background: "#111827",
//                   padding: 20,
//                   borderRadius: 16,
//                   border: "1px solid #1f2937",
//                   boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
//                 }}
//               >
//                 <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>{s.name}</div>
//                 <div style={{ opacity: 0.8 }}>{s.company || "—"}</div>
//                 <div style={{ marginTop: 10, fontSize: 14, color: "#3b82f6" }}>
//                   📦 Orders: {s.totalOrders}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* All Suppliers Section */}
//         <section style={{ marginTop: 40 }}>
//           <h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>📋 All Suppliers</h2>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: 16,
//             }}
//           >
//             {filteredSuppliers.map((s) => (
//               <div
//                 key={s._id}
//                 style={{
//                   background: "#111827",
//                   padding: 20,
//                   borderRadius: 16,
//                   border: "1px solid #1f2937",
//                 }}
//               >
//                 <div style={{ fontWeight: 700 }}>{s.name}</div>
//                 <div style={{ opacity: 0.8 }}>{s.email}</div>
//                 <div style={{ marginTop: 10, fontSize: 14 }}>{s.company || "—"}</div>
//                 <div style={{ marginTop: 6, fontSize: 13, opacity: 0.8 }}>
//                   📞 {s.phone}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Supplier Analysis Section */}
//         <section style={{ marginTop: 40 }}>
//           <h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>📈 Supplier Analysis</h2>
//           <SupplierAnalysisGraph suppliers={suppliers} />
//         </section>
//       </div>
//     </div>
//   );
// }

// function Card({ title, value, subtitle, color }) {
//   return (
//     <div
//       style={{
//         background: "#111827",
//         padding: 20,
//         borderRadius: 16,
//         border: "1px solid #1f2937",
//         boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
//       }}
//     >
//       <div style={{ opacity: 0.8, fontSize: 14 }}>{title}</div>
//       <div
//         style={{
//           fontSize: 32,
//           fontWeight: 800,
//           background: color,
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}
//       >
//         {value}
//       </div>
//       {subtitle && <div style={{ opacity: 0.7, fontSize: 13 }}>{subtitle}</div>}
//     </div>
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../pictures/logo.png"; //  imported logo
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Nav from "../adminNav/adminNav";
import { listSuppliers, getTopSuppliersApi } from "../../api/suppliers";

// Chart.js imports
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

//  Supplier Analysis Graph Component
const SupplierAnalysisGraph = React.forwardRef(({ suppliers }, ref) => {
  const sorted = [...suppliers]
    .sort((a, b) => (b.totalOrders || 0) - (a.totalOrders || 0))
    .slice(0, 5);

  const data = {
    labels: sorted.map((s) => s.name),
    datasets: [
      {
        label: "Total Orders",
        data: sorted.map((s) => s.totalOrders || 0),
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgba(37, 99, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: "red",   //  Dark legend text
        font: { size: 12, weight: "bold" },
      },
    },
    title: {
      display: true,
      text: "Supplier Analysis",
      color: "red",   //  Dark title
      font: { size: 18, weight: "bold" },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "red",   // Dark X-axis labels
        font: { size: 12, weight: "bold" },
      },
      grid: { color: "#cccccc" }, //  Light gray grid
    },
    y: {
      ticks: {
        color: "red",   //  Dark Y-axis labels
        font: { size: 12, weight: "bold" },
      },
      beginAtZero: true,
      grid: { color: "#cccccc" },
    },
  },
};

  return (
    <div
      style={{ background: "#111827", padding: 20, borderRadius: 16, marginTop: 30 }}
    >
      <Bar ref={ref} data={data} options={options} />
    </div>
  );
});

export default function SupplierHome() {
  const [count, setCount] = useState(0);
  const [top, setTop] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Ref to capture chart
  const chartRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await listSuppliers();
        setSuppliers(data?.suppliers || []);
        setCount(data?.suppliers?.length || 0);
        const t = await getTopSuppliersApi();
        setTop(t?.data?.topSuppliers || []);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  //  Filter suppliers
  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.company?.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  //  Filter top suppliers
  const filteredTop = top.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.company?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase())
  );

  //  Generate PDF
  const handleDownloadPDF = async () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "A4" });
    const pageW = doc.internal.pageSize.getWidth();
    const marginX = 40;

    // --- HEADER BAND ---
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageW, 90, "F");

    doc.addImage(logo, "PNG", marginX, 18, 56, 56);

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Hype Thread Pvt Ltd", marginX + 70, 36);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Colombo, Sri Lanka | info@hypethread.com | +94 77 123 4567", marginX + 70, 52);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Supplier Report", marginX, 120);

    doc.setFontSize(10);
    doc.setTextColor(200);
    doc.text(`Generated: ${new Date().toLocaleString()}`, marginX, 135);

    let yPos = 150;

    // --- TOP SUPPLIERS ---
    if (filteredTop.length > 0) {
      doc.setFontSize(12);
      doc.setTextColor(200, 0, 0);
      doc.text(" Top Suppliers", marginX, yPos);

      autoTable(doc, {
        startY: yPos + 8,
        head: [["Name", "Company", "Orders"]],
        body: filteredTop.map((s) => [s.name, s.company || "—", s.totalOrders || 0]),
        headStyles: { fillColor: [200, 0, 0], textColor: 255 },
        bodyStyles: { fillColor: [255, 240, 240] },
        margin: { left: marginX, right: marginX },
      });

      yPos = doc.lastAutoTable.finalY + 20;
    }

    // --- ALL SUPPLIERS ---
    const dataToPrint = filteredSuppliers.length > 0 ? filteredSuppliers : suppliers;

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`${search ? " Filtered Suppliers" : " All Suppliers"}`, marginX, yPos);

    autoTable(doc, {
      startY: yPos + 8,
      head: [["Name", "Email", "Company", "Phone"]],
      body: dataToPrint.map((s) => [
        s.name,
        s.email,
        s.company || "—",
        s.phone || "—",
      ]),
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      margin: { left: marginX, right: marginX },
      didDrawPage: () => {
        const pageH = doc.internal.pageSize.getHeight();
        doc.setDrawColor(220);
        doc.line(marginX, pageH - 40, pageW - marginX, pageH - 40);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(100);

        doc.text("Hype Thread • Supplier Report", marginX, pageH - 22);
        doc.text(`Page ${doc.internal.getNumberOfPages()}`, pageW - marginX, pageH - 22, {
          align: "right",
        });
      },
    });

    // --- ADD SUPPLIER ANALYSIS GRAPH ---
    if (chartRef.current) {
      const chartCanvas = chartRef.current.canvas;
      const chartImg = chartCanvas.toDataURL("image/png", 1.0);
      const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 30 : yPos + 30;

      doc.addPage(); // put graph on a new page
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text(" Supplier Analysis", marginX, 50);
      doc.addImage(chartImg, "PNG", marginX, 70, pageW - marginX * 2, 300);
    }

    doc.save("suppliers_report.pdf");
  };

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: 250,
          padding: 24,
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Heading + Back Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0, fontSize: "2rem" , color:"white" }}>📊 Supplier Dashboard</h1>

          <button
            onClick={() => navigate(-1)}
            style={{
              background: "transparent",
              color: "#3b82f6",
              border: "1px solid #3b82f6",
              padding: "6px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ⬅ Back
          </button>
        </div>

        {/* Dashboard Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
            marginTop: 20,
          }}
        >
          <Card
            title="Total Suppliers"
            value={count}
            color="linear-gradient(135deg,#3b82f6,#2563eb)"
          />
          <Card
            title="Top Supplier"
            value={top?.[0]?.name || "—"}
            subtitle={`${top?.[0]?.totalOrders ?? 0} orders`}
            color="linear-gradient(135deg,#10b981,#059669)"
          />
        </div>

        {/* Search + Download */}
        <section style={{ marginTop: 40 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <input
              type="text"
              placeholder="🔍 Search suppliers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: 8,
                borderRadius: 8,
                border: "1px solid #374151",
                background: "#1e293b",
                color: "white",
                width: "60%",
              }}
            />
            <button
              onClick={handleDownloadPDF}
              style={{
                background: "#10b981",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              ⬇ Download PDF
            </button>
          </div>

          {/* Top Suppliers */}
          <h2 style={{ fontSize: "1.5rem", marginBottom: 16 , color:"white"}}>🏆 Top Suppliers</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {filteredTop.map((s) => (
              <div
                key={s._id}
                style={{
                  background: "#111827",
                  padding: 20,
                  borderRadius: 16,
                  border: "1px solid #1f2937",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>{s.name}</div>
                <div style={{ opacity: 0.8 }}>{s.company || "—"}</div>
                <div style={{ marginTop: 10, fontSize: 14, color: "#3b82f6" }}>
                  📦 Orders: {s.totalOrders}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Suppliers Section */}
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 16 ,color:"white"}}>📋 All Suppliers</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {filteredSuppliers.map((s) => (
              <div
                key={s._id}
                style={{
                  background: "#111827",
                  padding: 20,
                  borderRadius: 16,
                  border: "1px solid #1f2937",
                }}
              >
                <div style={{ fontWeight: 700 }}>{s.name}</div>
                <div style={{ opacity: 0.8 }}>{s.email}</div>
                <div style={{ marginTop: 10, fontSize: 14 }}>{s.company || "—"}</div>
                <div style={{ marginTop: 6, fontSize: 13, opacity: 0.8 }}>
                  📞 {s.phone}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Supplier Analysis Section */}
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 16 , color:"white"}}>📈 Supplier Analysis</h2>
          <SupplierAnalysisGraph suppliers={suppliers} ref={chartRef} />
        </section>
      </div>
    </div>
  );
}

function Card({ title, value, subtitle, color }) {
  return (
    <div
      style={{
        background: "#111827",
        padding: 20,
        borderRadius: 16,
        border: "1px solid #1f2937",
        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div style={{ opacity: 0.8, fontSize: 14 }}>{title}</div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 800,
          background: color,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {value}
      </div>
      {subtitle && <div style={{ opacity: 0.7, fontSize: 13 }}>{subtitle}</div>}
    </div>
  );
}
