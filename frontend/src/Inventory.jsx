import React, { useState, useEffect } from "react";
import {
  FaBoxes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaCoins,
} from "react-icons/fa";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import AdminNav from "./NavBar_Dev.jsx";
import "./inventory.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const API_URL = "http://localhost:5000/api/product";

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      console.log("Fetched data:", data); // Debug log
      // Ensure data is always an array and filter out invalid items
      const validItems = (Array.isArray(data) ? data : []).filter(item => 
        item && typeof item === 'object' && (item._id || item.id)
      );
      console.log("Valid items:", validItems); // Debug log
      setItems(validItems);
    } catch (err) {
      console.error("Error fetching inventory:", err);
      setError(err.message);
      // Set empty array on error to prevent filter errors
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Stock summary with default reorder = 5
  const totalProducts = Array.isArray(items) ? items.length : 0;
  const inStock = Array.isArray(items) ? items.filter((i) => i && typeof i.stockQuantity === 'number' && i.stockQuantity > (i.reorder || 5)).length : 0;
  const lowStock = Array.isArray(items) ? items.filter(
    (i) => i && typeof i.stockQuantity === 'number' && i.stockQuantity > 0 && i.stockQuantity <= (i.reorder || 5)
  ).length : 0;
  const outOfStock = Array.isArray(items) ? items.filter((i) => i && typeof i.stockQuantity === 'number' && i.stockQuantity === 0).length : 0;
  const totalStockValue = Array.isArray(items) ? items.reduce(
    (acc, i) => acc + (i && typeof i.stockQuantity === 'number' ? i.stockQuantity * (i.price || 0) : 0),
    0
  ) : 0;

  const handleInputChange = (id, value) => {
    const numValue = parseInt(value) || "";
    console.log(`Input change for ${id}: ${value} -> ${numValue}`);
    
    setItems((prev) =>
      (Array.isArray(prev) ? prev : []).map((item) =>
        item && item._id === id ? { ...item, inputCount: numValue } : item
      ).filter(Boolean)
    );
  };

  // Update stock
  const updateStock = async (id, change) => {
    const item = items.find((i) => i && i._id === id);
    if (!item) {
      console.error("Item not found:", id);
      return;
    }

    const currentStock = parseInt(item.stockQuantity) || 0;
    const changeAmount = parseInt(change) || 0;
    const newStock = Math.max(currentStock + changeAmount, 0);

    console.log(`Updating stock for ${item.name}: ${currentStock} + ${changeAmount} = ${newStock}`);

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stockQuantity: newStock }),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const updated = await res.json();
      console.log("Update response:", updated);

      // Update the local state
      setItems((prev) =>
        (Array.isArray(prev) ? prev : []).map((i) => 
          i && i._id === id ? { ...i, stockQuantity: newStock, inputCount: "" } : i
        ).filter(Boolean)
      );
    } catch (err) {
      console.error("Error updating stock:", err);
      alert("Failed to update stock. Please try again.");
    }
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Filtered items
  const filteredItems = Array.isArray(items) ? items.filter((item) => {
    // Ensure item exists and has required properties
    if (!item || !item.name) return false;
    
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      !statusFilter ||
      (statusFilter === "in-stock" && item && typeof item.stockQuantity === 'number' && item.stockQuantity > (item.reorder || 5)) ||
      (statusFilter === "low-stock" &&
        item && typeof item.stockQuantity === 'number' &&
        item.stockQuantity > 0 &&
        item.stockQuantity <= (item.reorder || 5)) ||
      (statusFilter === "out-of-stock" && item && typeof item.stockQuantity === 'number' && item.stockQuantity === 0);
    return matchesSearch && matchesStatus;
  }) : [];

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Inventory Product Details", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
  
    const tableColumn = ["Product", "Category", "Stock", "Price", "Status", "Last Updated"];
    const tableRows = [];
  
    filteredItems.forEach(item => {
      let status = "In Stock";
      if (item.stockQuantity === 0) status = "Out of Stock";
      else if (item.stockQuantity <= (item.reorder || 5)) status = "Low Stock";
  
      const itemData = [
        item.name,
        item.category,
        item.stockQuantity,
        item.price,
        status,
        new Date(item.updatedAt).toISOString().split("T")[0]
      ];
      tableRows.push(itemData);
    });
  
    autoTable(doc, { // <-- use autoTable function
      head: [tableColumn],
      body: tableRows,
      startY: 30,
    });
  
    doc.save("inventory_details.pdf");
  };

  return (
    <div className="inventory-page">
      <AdminNav />

      <div className="inventory-main">
        <h2 className="inventory-title">Inventory Management</h2>

        <div className="summary-cards">
          <div className="card">
            <FaBoxes style={{ color: "#3b82f6", marginRight: "8px" }} /> TOTAL
            PRODUCTS
            <span>{totalProducts}</span>
          </div>
          <div className="card">
            <FaCheckCircle style={{ color: "#10b981", marginRight: "8px" }} />{" "}
            IN STOCK
            <span>{inStock}</span>
          </div>
          <div className="card">
            <FaExclamationTriangle
              style={{ color: "#fbbf24", marginRight: "8px" }}
            />{" "}
            LOW STOCK
            <span>{lowStock}</span>
          </div>
          <div className="card">
            <FaTimesCircle style={{ color: "#ef4444", marginRight: "8px" }} />{" "}
            OUT OF STOCK
            <span>{outOfStock}</span>
          </div>
          <div className="card">
            <FaCoins style={{ color: "#60a5fa", marginRight: "8px" }} /> TOTAL
            STOCK VALUE
            <span>Rs. {totalStockValue}</span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="inventory-controls">
          <div className="search-wrapper" style={{ position: "relative", flex: 1 }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="inventory-search"
            />
            {searchQuery && (
              <ul className="search-suggestions">
                {(Array.isArray(items) ? items : [])
                  .filter((item) =>
                    item && item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((item) => (
                    <li key={item._id || item.id} onClick={() => setSearchQuery(item.name)}>
                      {item.name}
                    </li>
                  ))}
              </ul>
            )}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="inventory-filter"
          >
            <option value="">All Status</option>
            <option value="in-stock">In Stock</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>

        <div className="divider" />

        {loading && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>Loading inventory...</p>
          </div>
        )}

        {error && (
          <div style={{ 
            textAlign: 'center', 
            padding: '20px', 
            backgroundColor: '#fee2e2', 
            color: '#dc2626',
            borderRadius: '8px',
            margin: '20px 0'
          }}>
            <p>Error: {error}</p>
            <button 
              onClick={fetchProducts}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>No products found in inventory.</p>
          </div>
        )}

        <div style={{ marginBottom: "12px" }}>
        <button className="btn-download-pdf" onClick={downloadPDF}>
          Download PDF
        </button>
        </div>

        {!loading && !error && items.length > 0 && (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Price</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.filter(item => item && item._id).map((item, index) => {
              let status = "In Stock";
              if ((item.stockQuantity || 0) === 0) status = "Out of Stock";
              else if ((item.stockQuantity || 0) <= (item.reorder || 5)) status = "Low Stock";

              return (
                <tr key={item._id || index} className={index % 2 === 0 ? "even-row" : ""}>
                  <td>{item.name || 'N/A'}</td>
                  <td>{item.category || 'N/A'}</td>
                  <td>{item.stockQuantity}</td>
                  <td>{item.price}</td>
                  <td
                    className={`status ${status.replace(" ", "-").toLowerCase()}`}
                  >
                    {status}
                  </td>
                  <td>
                    {new Date(item.updatedAt).toISOString().split("T")[0]}
                  </td>
                  <td>
                    <div className="quantity-control">
                      <button
                        className="btn-minus"
                        onClick={() => {
                          const amount = parseInt(item.inputCount) || 1;
                          console.log(`Minus button clicked for ${item.name}, amount: ${amount}`);
                          updateStock(item._id, -amount);
                        }}
                        title="Decrease stock"
                      >
                        <AiOutlineMinus size={16} />
                      </button>

                      <input
                        type="number"
                        min="1"
                        value={item.inputCount || ""}
                        onChange={(e) =>
                          handleInputChange(item._id, e.target.value)
                        }
                        placeholder="1"
                        title="Enter quantity to add/remove"
                      />

                      <button
                        className="btn-plus"
                        onClick={() => {
                          const amount = parseInt(item.inputCount) || 1;
                          console.log(`Plus button clicked for ${item.name}, amount: ${amount}`);
                          updateStock(item._id, amount);
                        }}
                        title="Increase stock"
                      >
                        <AiOutlinePlus size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
};

export default Inventory;
