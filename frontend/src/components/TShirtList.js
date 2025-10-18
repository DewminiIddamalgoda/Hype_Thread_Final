

// frontend/src/components/TShirtList.js
import React, { useEffect, useState } from "react";
import api from "../api/api";

function TShirtList({ onSelect }) {
  const [shirts, setShirts] = useState([]);

  const fetchShirts = async () => {
    const items = await api.getTShirts();
    setShirts(items);
  };

  useEffect(() => {
    fetchShirts();
  }, []);

  const handleDelete = async (id) => {
    await api.deleteTShirt(id);
    fetchShirts();
  };

  return (
    <div>
      {shirts.map((shirt) => (
        <div
          key={shirt._id}
          style={{
            background: "#1b2a49",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <h3 style={{ color: "#64ffda" }}>{shirt.name}</h3>
          <p style={{ color: "#cfd8dc" }}>{shirt.frontText}</p>
          {shirt.frontTexturePath && (
            <img src={shirt.frontTexturePath} alt="front" width="100" />
          )}
          <div style={{ marginTop: "8px" }}>
            <button onClick={() => onSelect && onSelect(shirt)}>✏ Edit</button>
            <button
              onClick={() => handleDelete(shirt._id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
      {!shirts.length && <p style={{ color: "#aaa" }}>No items.</p>}
    </div>
  );
}

export default TShirtList;