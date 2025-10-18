import React, { useEffect, useState } from "react";
import Nav from "../adminNav/adminNav";
import { getSupplier, deleteSupplierApi } from "../../api/suppliers";
import { useNavigate, useParams } from "react-router-dom";

export default function DeleteSupplier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getSupplier(id);
        setSupplier(data?.supplier);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function onDelete() {
    await deleteSupplierApi(id);
    navigate("/suppliers/list");
  }

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <div style={{ flex: 1, marginLeft: 250, padding: 24, background: "#0f172a", minHeight: "100vh", color: "white" }}>
        <h1 style={{ marginTop: 0 }}>Delete Supplier</h1>
        {loading ? "Loading..." : supplier ? (
          <div>
            <p>Are you sure you want to delete <b>{supplier.name}</b>?</p>
            <button onClick={onDelete} style={{ background: "#b91c1c", color: "white", padding: "10px 12px", borderRadius: 8, border: "none" }}>
              Yes, delete
            </button>
          </div>
        ) : <div>Not found</div>}
      </div>
    </div>
  );
}
