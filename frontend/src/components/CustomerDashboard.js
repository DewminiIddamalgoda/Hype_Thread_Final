// import React, { useEffect, useState } from 'react';
// import api from '../api/api';
// import './AdminCustomer.css';

// export default function CustomerDashboard({ customerName }) {
//   const [designs, setDesigns] = useState([]);

//   // If your app has auth, replace filter with server-side query.
//   const fetchDesigns = async () => {
//     try {
//       const res = await api.get('/tshirts');
//       if (customerName) {
//         setDesigns(res.data.filter(d => d.createdBy === customerName || d.name === customerName || true));
//       } else {
//         setDesigns(res.data);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => { fetchDesigns(); }, [customerName]);

//   return (
//     <div className="dashboard">
//       <h2>My Designs</h2>
//       <div className="design-grid">
//         {designs.map(item => (
//           <div className="design-card" key={item._id}>
//             {item.frontTexturePath ? <img src={item.frontTexturePath} alt="design" /> : <div className="placeholder">No Image</div>}
//             <div className="card-body">
//               <div className="title">{item.name}</div>
//               <div className={'status '+(item.status||'pending')}>{item.status||'pending'}</div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
// frontend/src/components/CustomerDashboard.js
import React, { useEffect, useState } from "react";
import api from "../api/api";
import "./AdminCustomer.css";
import HeaderNav from "../components/HeaderNav";


export default function CustomerDashboard({ customerName }) {
  const [designs, setDesigns] = useState([]);

  const fetchDesigns = async () => {
    try {
      const list = await api.getTShirts();
      // If you add real auth later, do server-side filtering.
      if (customerName) {
        setDesigns(
          list.filter(
            (d) =>
              d.createdBy === customerName || d.name === customerName || true
          )
        );
      } else {
        setDesigns(list);
      }
    } catch (err) {
      console.error("Failed to load designs:", err);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  return (
    <div className="dashboard">
      <h2>My Pre-designs</h2>
      <div className="design-grid">
        {designs.map((item) => (
          <div className="design-card" key={item._id}>
            {item.frontTexturePath ? (
              <img src={item.frontTexturePath} alt="design" />
            ) : (
              <div className="placeholder">No Image</div>
            )}
            <div className="card-body">
              <div className="title">{item.name}</div>
              <div className={"status " + (item.status || "pending")}>
                {item.status || "pending"}
              </div>
            </div>
          </div>
        ))}
        {!designs.length && <p style={{ color: "#aaa" }}>No pre-designs yet.</p>}
      </div>
    </div>
  );
}