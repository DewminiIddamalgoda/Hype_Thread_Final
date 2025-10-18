// import React, { useEffect, useRef, useState } from "react";
// import Nav from "../adminNav/adminNav";
// import {
//   listOrdersBySupplier,
//   updateOrderStatusApi,
//   getSupplier,
// } from "../../api/suppliers";
// import { Link, useParams } from "react-router-dom";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";   // ✅ Add this
// import html2canvas from "html2canvas";
// import logo from "../pictures/logo.png";

// export default function SupplierOrders() {
//   const { id } = useParams();
//   const [orders, setOrders] = useState([]);
//   const [supplier, setSupplier] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const ordersRef = useRef(null);

//   async function load() {
//     setLoading(true);
//     try {
//       const [{ data: s }, { data: o }] = await Promise.all([
//         getSupplier(id),
//         listOrdersBySupplier(id),
//       ]);
//       setSupplier(s?.supplier || null);
//       setOrders(o?.orders || []);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, [id]);

//   async function setStatus(orderId, status) {
//     await updateOrderStatusApi(orderId, status);
//     load();
//   }

//   // ✅ Download PDF with header + captured content
//   const handleDownloadPdf = async () => {
//     if (!ordersRef.current) return;

//     // Capture order content
//     const canvas = await html2canvas(ordersRef.current, {
//       scale: 2,
//       backgroundColor: "#fff",
//     });
//     const imgData = canvas.toDataURL("image/png");

//     // Init PDF
//     const pdf = new jsPDF("p", "pt", "a4");
//     const pageW = pdf.internal.pageSize.getWidth();
//     const pageH = pdf.internal.pageSize.getHeight();

//     // --- Letterhead ---
// pdf.setFillColor(12, 18, 40); // navy header
// pdf.rect(0, 0, pageW, 90, "F");

// // Logo
// try {
//   const logoImg = new Image();
//   logoImg.src = logo;
//   await new Promise((res, rej) => {
//     logoImg.onload = res;
//     logoImg.onerror = rej;
//   });
//   pdf.addImage(logoImg, "PNG", 40, 18, 50, 50);
// } catch (err) {
//   console.warn("Logo failed, skipping");
// }

// // Company Title
// pdf.setTextColor(255, 255, 255);
// pdf.setFont("helvetica", "bold");
// pdf.setFontSize(18);
// pdf.text("Hype Thread Pvt Ltd", 110, 32);

// pdf.setFontSize(22);
// pdf.text("Supplier Orders Report", 110, 58);

// // Generated date
// pdf.setFontSize(10);
// pdf.setFont("helvetica", "normal");
// pdf.text(
//   `Generated: ${new Date().toLocaleString()}`,
//   pageW - 40,
//   78,
//   { align: "right" }
// );
// // ✅ Supplier name
// if (supplier?.name) {
//   pdf.setFontSize(14);
//   pdf.setFont("helvetica", "italic");
//   pdf.text(`Supplier: ${supplier.name}`, 110, 78);
// }

// pdf.setFontSize(10);
// pdf.setFont("helvetica", "normal");
// pdf.text(
//   `Generated: ${new Date().toLocaleString()}`,
//   pageW - 40,
//   78,
//   { align: "right" }
// );
// // --- Supplier Info Table ---
// autoTable(pdf, {
//   startY: 100,
//   head: [["Supplier Name", "Company", "Email", "Phone"]],
//   body: [[
//     supplier?.name || "—",
//     supplier?.company || "—",
//     supplier?.email || "—",
//     supplier?.phone || "—",
//   ]],
//   headStyles: {
//     fillColor: [59, 130, 246],
//     textColor: 255,
//     fontStyle: "bold",
//   },
//   styles: { fontSize: 11, cellPadding: 6 },
//   margin: { left: 40, right: 40 },
// });




    

//     // --- Add captured orders ---
//     const imgW = pageW - 60;
//     const imgH = (canvas.height * imgW) / canvas.width;

//     let y = 110;
//     if (imgH < pageH - y) {
//       pdf.addImage(imgData, "PNG", 30, y, imgW, imgH);
//     } else {
//       // multipage handling
//       let position = y;
//       let heightLeft = imgH;
//       while (heightLeft > 0) {
//         pdf.addImage(imgData, "PNG", 30, position, imgW, imgH);
//         heightLeft -= pageH - y;
//         if (heightLeft > 0) {
//           pdf.addPage();
//           position = 20;
//         }
//       }
//     }

//     pdf.save(
//       `Supplier_${supplier?.name || "Orders"}_Report_${new Date()
//         .toISOString()
//         .slice(0, 19)
//         .replace(/[:T]/g, "-")}.pdf`
//     );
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
//           fontFamily:
//             "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
//         }}
//       >
//         {/* Header Row */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             marginBottom: 20,
//           }}
//         >
//           <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700 }}>
//             Orders — {supplier?.name || "Supplier"}
//           </h1>
//           <div style={{ display: "flex", gap: 12 }}>
//             <Link
//               to={`/supplier/${id}/place-order`}
//               style={{
//                 background: "#16a34a",
//                 color: "white",
//                 padding: "10px 14px",
//                 borderRadius: 8,
//                 textDecoration: "none",
//                 fontWeight: 600,
//               }}
//             >
//               + Place Order
//             </Link>
//             <button
//               onClick={handleDownloadPdf}
//               style={{
//                 background: "#3b82f6",
//                 color: "white",
//                 padding: "10px 14px",
//                 borderRadius: 8,
//                 border: "none",
//                 cursor: "pointer",
//                 fontWeight: 600,
//               }}
//             >
//               ⬇ Download PDF
//             </button>
//           </div>
//         </div>

//         {/* Orders Section */}
//         {loading ? (
//           "Loading..."
//         ) : (
//           <div ref={ordersRef} style={{ display: "grid", gap: 16 }}>
//             {orders.map((o) => (
//               <div
//                 key={o._id}
//                 style={{
//                   background: "#111827",
//                   padding: 20,
//                   borderRadius: 16,
//                   border: "1px solid #1f2937",
//                   boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
//                 }}
//               >
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                   }}
//                 >
//                   <div>
//                     <div style={{ fontWeight: 700, fontSize: "1rem" }}>
//                       Order #{o._id.slice(-6).toUpperCase()}
//                     </div>
//                     <div style={{ fontSize: 13, opacity: 0.8 }}>
//                       Status:{" "}
//                       <span style={{ color: "#38bdf8", fontWeight: 600 }}>
//                         {o.status}
//                       </span>
//                     </div>
//                   </div>
                  
//                   <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
//                     {[
//                       "pending",
//                       "processing",
//                       "shipped",
//                       "delivered",
//                       "cancelled",
//                     ].map((st) => (
//                       <button
//                         key={st}
//                         onClick={() => setStatus(o._id, st)}
//                         style={{
//                           padding: "6px 8px",
//                           borderRadius: 6,
//                           border: "1px solid #374151",
//                           background:
//                             o.status === st ? "#3b82f6" : "#1f2937",
//                           color: "white",
//                           cursor: "pointer",
//                           fontSize: 12,
//                         }}
//                       >
//                         {st}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 <div
//                   style={{
//                     marginTop: 10,
//                     fontSize: 14,
//                     fontWeight: 600,
//                     color: "#10b981",
//                   }}
//                 >
//                   Total: {o.totalAmount?.toLocaleString?.() || o.totalAmount}
//                 </div>

//                 <div style={{ marginTop: 10 }}>
//                   <b>Products:</b>
//                   <ul style={{ marginTop: 6, paddingLeft: 20 }}>
//                     {o.products.map((p, i) => (
//                       <li key={i} style={{ fontSize: 14 }}>
//                         {p.name} — {p.size}/{p.color} × {p.quantity} @{" "}
//                         {p.unitPrice}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//             {!orders.length && (
//               <div
//                 style={{
//                   background: "#111827",
//                   padding: 20,
//                   borderRadius: 12,
//                   textAlign: "center",
//                   opacity: 0.8,
//                 }}
//               >
//                 No orders yet.
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import {
  listOrdersBySupplier,
  updateOrderStatusApi,
  getSupplier,
} from "../../api/suppliers";
import { Link, useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../pictures/logo.png";

export default function SupplierOrders() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [{ data: s }, { data: o }] = await Promise.all([
        getSupplier(id),
        listOrdersBySupplier(id),
      ]);
      setSupplier(s?.supplier || null);
      setOrders(o?.orders || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function setStatus(orderId, status) {
    await updateOrderStatusApi(orderId, status);
    load();
  }

  // ✅ Generate PDF
  const handleDownloadPdf = async () => {
    const pdf = new jsPDF("p", "pt", "a4");
    const pageW = pdf.internal.pageSize.getWidth();

    // --- Letterhead ---
    pdf.setFillColor(12, 18, 40); // navy header
    pdf.rect(0, 0, pageW, 90, "F");

    try {
      const logoImg = new Image();
      logoImg.src = logo;
      await new Promise((res, rej) => {
        logoImg.onload = res;
        logoImg.onerror = rej;
      });
      pdf.addImage(logoImg, "PNG", 40, 18, 50, 50);
    } catch (err) {
      console.warn("Logo failed, skipping");
    }

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text("Hype Thread Pvt Ltd", 110, 32);

    pdf.setFontSize(22);
    pdf.text("Supplier Orders Report", 110, 58);

    // --- Supplier Info Table ---
    autoTable(pdf, {
      startY: 110,
      head: [["Supplier Name", "Company", "Email", "Phone"]],
      body: [[
        supplier?.name || "—",
        supplier?.company || "—",
        supplier?.email || "—",
        supplier?.phone || "—",
      ]],
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 11, cellPadding: 6 },
      margin: { left: 40, right: 40 },
    });

    // --- Orders Table ---
    autoTable(pdf, {
      startY: pdf.lastAutoTable.finalY + 20,
      head: [["Order ID", "Status", "Total Amount", "Products"]],
      body: orders.map((o) => [
        o._id.slice(-6).toUpperCase(),
        o.status,
        o.totalAmount?.toLocaleString?.() || o.totalAmount,
        o.products
          .map(
            (p) =>
              `${p.name} (${p.size}/${p.color}) × ${p.quantity} @ ${p.unitPrice}`
          )
          .join("\n"),
      ]),
      headStyles: {
        fillColor: [16, 185, 129], // green header
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 10, cellPadding: 6, valign: "top" },
      columnStyles: {
        0: { cellWidth: 80 },
        1: { cellWidth: 80 },
        2: { cellWidth: 100 },
        3: { cellWidth: "auto" },
      },
      margin: { left: 40, right: 40 },
    });

    // --- Footer ---
    const pageH = pdf.internal.pageSize.getHeight();
    pdf.setFontSize(10);
    pdf.setTextColor(0,0,0);
    pdf.text(`Supplier: ${supplier?.name || "—"}`, 40, pageH - 35);
    pdf.text(`Generated on: ${new Date().toLocaleString()}`, 40, pageH - 20); //date
    pdf.text(
      `Page ${pdf.internal.getNumberOfPages()}`,
      pageW - 40,
      pageH - 20,
      { align: "right" }
    );

    pdf.save(
      `Supplier_${supplier?.name || "Orders"}_Report_${new Date()
        .toISOString()
        .slice(0, 19)
        .replace(/[:T]/g, "-")}.pdf`
    );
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
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial",
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700 , color: "white" }}>
            Orders — {supplier?.name || "Supplier"}
          </h1>
          <div style={{ display: "flex", gap: 12 }}>
            
            <Link
              to={`/supplier/${id}/place-order`}
              style={{
                background: "#16a34a",
                color: "white",
                padding: "10px 14px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              + Place Order
            </Link>
            <button
              onClick={handleDownloadPdf}
              style={{
                background: "#3b82f6",
                color: "white",
                padding: "10px 14px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ⬇ Order Report
            </button>
            <button
              onClick={() => navigate(-1)}
              style={{
                background: "transparent",
                color: "#f87171",
                border: "1px solid #f87171",
                padding: "8px 14px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ⬅ Back
            </button>
          </div>
        </div>

        {/* Orders Section */}
        {loading ? (
          "Loading..."
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {orders.map((o) => (
              <div
                key={o._id}
                style={{
                  background: "#111827",
                  padding: 20,
                  borderRadius: 16,
                  border: "1px solid #1f2937",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                      Order #{o._id.slice(-6).toUpperCase()}
                    </div>
                    <div style={{ fontSize: 13, opacity: 0.8 }}>
                      Status:{" "}
                      <span style={{ color: "#38bdf8", fontWeight: 600 }}>
                        {o.status}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["pending","processing","shipped","delivered","cancelled"].map((st) => (
                      <button
                        key={st}
                        onClick={() => setStatus(o._id, st)}
                        style={{
                          padding: "6px 8px",
                          borderRadius: 6,
                          border: "1px solid #374151",
                          background: o.status === st ? "#3b82f6" : "#1f2937",
                          color: "white",
                          cursor: "pointer",
                          fontSize: 12,
                        }}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 10,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#10b981",
                  }}
                >
                  Total: {o.totalAmount?.toLocaleString?.() || o.totalAmount}
                </div>

                <div style={{ marginTop: 10 }}>
                  <b>Products:</b>
                  <ul style={{ marginTop: 6, paddingLeft: 20 }}>
                    {o.products.map((p, i) => (
                      <li key={i} style={{ fontSize: 14 }}>
                        {p.name} — {p.size}/{p.color} × {p.quantity} @{" "}
                        {p.unitPrice}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {!orders.length && (
              <div
                style={{
                  background: "#111827",
                  padding: 20,
                  borderRadius: 12,
                  textAlign: "center",
                  opacity: 0.8,
                }}
              >
                No orders yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
