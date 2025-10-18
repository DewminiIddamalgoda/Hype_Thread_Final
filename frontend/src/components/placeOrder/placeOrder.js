
import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import { getSupplier, placeOrderApi } from "../../api/suppliers";
import { useNavigate, useParams } from "react-router-dom";

const PlaceOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState(null);
  const [rows, setRows] = useState([
    { name: "", brand: "HYPE THREAD", size: "", color: "", material: "", quantity: "", unitPrice: "" }
  ]);
  const [isSaving, setIsSaving] = useState(false);
  const [formErrors, setFormErrors] = useState([]);

  // Fetch supplier data
  useEffect(() => {
    const fetchSupplierData = async () => {
      try {
        const { data } = await getSupplier(id);
        setSupplier(data?.supplier);
      } catch (error) {
        alert("Error fetching supplier data: " + (error?.response?.data?.message || error.message));
      }
    };
    fetchSupplierData();
  }, [id]);

  // Handle input changes in the order rows
  const handleRowChange = (index, key, value) => {
    setRows((prevRows) =>
      prevRows.map((row, idx) =>
        idx === index
          ? {
              ...row,
              [key]:
                key === "quantity" || key === "unitPrice" ? (value ? value : "") : value,
            }
          : row
      )
    );
  };

  // Add a new row
  const addRow = () => setRows((prevRows) => [...prevRows, { name: "", brand: "HYPE THREAD", size: "", color: "", material: "", quantity: "", unitPrice: "" }]);

  // Remove a row
  const removeRow = (index) => setRows((prevRows) => prevRows.filter((_, idx) => idx !== index));

  // Validate the form
  const validateForm = () => {
    const errors = [];
    rows.forEach((row, index) => {
      if (!row.name) errors.push(`Name is required for row ${index + 1}`);
      if (!row.quantity || row.quantity <= 0) errors.push(`Quantity must be greater than 0 for row ${index + 1}`);
      if (!row.unitPrice || row.unitPrice <= 0) errors.push(`Unit Price must be greater than 0 for row ${index + 1}`);
    });
    setFormErrors(errors);
    return errors.length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSaving(true);
    try {
      await placeOrderApi(id, {
        products: rows.filter((row) => row.name && row.quantity > 0 && row.unitPrice > 0),
      });
      navigate(`/supplier/${id}/orders`);
    } catch (error) {
      alert("Error placing order: " + (error?.response?.data?.message || error.message));
    } finally {
      setIsSaving(false);
    }
  };

  // Calculate total amount
  const totalAmount = rows.reduce(
    (total, row) => total + (Number(row.quantity) * Number(row.unitPrice) || 0),
    0
  );

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div
        className="place-order-page"
        style={{
          flex: 1,
          marginLeft: 250,
          padding: 24,
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
        }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "transparent",
            color: "#3b82f6",
            border: "1px solid #3b82f6",
            padding: "8px 14px",
            borderRadius: 8,
            cursor: "pointer",
            marginBottom: 20,
            fontWeight: 600,
          }}
        >
          ⬅ Back
        </button>

        <h1 style={{ marginTop: 0, color:"white" }}>Place Order — {supplier?.name || "Supplier"}</h1>

        {/* Form */}
        <form
          className="place-order-form"
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: 12 }}
        >
          {rows.map((row, index) => (
            <div key={index} className="place-order-row" style={rowContainerStyle}>
              <div className="inputs-grid" style={inputGridStyle}>
                {["name", "brand", "size", "color", "material"].map((key) => (
                  <input
                    key={key}
                    value={row[key]}
                    onChange={(e) => handleRowChange(index, key, e.target.value)}
                    placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)}`}
                    style={inputStyle}
                  />
                ))}
                <textarea
                  value={row.quantity}
                  onChange={(e) => handleRowChange(index, "quantity", e.target.value)}
                  placeholder="Quantity"
                  style={inputStyle}
                />
                <textarea
                  value={row.unitPrice}
                  onChange={(e) => handleRowChange(index, "unitPrice", e.target.value)}
                  placeholder="Unit Price"
                  style={inputStyle}
                />
              </div>

              <div className="row-footer" style={rowFooterStyle}>
                <div>Row total: {(row.quantity * row.unitPrice) || 0}</div>
                <button type="button" onClick={() => removeRow(index)} className="remove-row" style={dangerBtn}>
                  Remove
                </button>
              </div>

              {/* Error display */}
              {formErrors.length > 0 && (
                <div style={{ color: "#fca5a5", fontSize: "0.9rem" }}>
                  {formErrors.join(", ")}
                </div>
              )}
            </div>
          ))}

          <div className="actions" style={{ display: "flex", gap: 8 }}>
            <button type="button" onClick={addRow} className="add-row" style={secondaryBtn}>
              + Add Row
            </button>
            <div className="order-total" style={{ marginLeft: "auto", fontWeight: 700 }}>Total: {totalAmount}</div>
            <button type="submit" disabled={isSaving} className="submit-order" style={submitBtn}>
              {isSaving ? "Placing..." : "Place Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const inputStyle = { padding: 10, borderRadius: 8, border: "1px solid #1f2937", background: "#111827", color: "white" };
const submitBtn = { background: "#16a34a", color: "white", padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer" };
const secondaryBtn = { background: "#1f2937", color: "white", padding: "10px 12px", borderRadius: 8, border: "1px solid #374151", cursor: "pointer" };
const dangerBtn = { background: "#7f1d1d", color: "white", padding: "8px 10px", borderRadius: 8, border: "none", cursor: "pointer" };

const rowContainerStyle = { background: "#111827", padding: 12, borderRadius: 8, border: "1px solid #1f2937", display: "grid", gap: 8 };
const inputGridStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8 };
const rowFooterStyle = { display: "flex", justifyContent: "space-between" };

export default PlaceOrder;
