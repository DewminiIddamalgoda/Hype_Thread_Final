import React, { useState } from "react";
import Nav from "../adminNav/adminNav";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddAdmin() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { name, email, phone, password, confirmPassword } = inputs;

    if (!name || !email || !phone || !password || !confirmPassword) {
      alert("All fields are required!");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format!");
      return false;
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      alert("Phone number must be exactly 10 digits!");
      return false;
    }

    if (password.length < 8 || !/\d/.test(password) || !/[A-Za-z]/.test(password)) {
      alert("Password must be at least 8 characters long and include both letters and numbers!");
      return false;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await axios.post("http://localhost:5000/Admins/add", {
        name: String(inputs.name),
        email: String(inputs.email),
        phone: String(inputs.phone),
        password: String(inputs.password),
      });
      alert("Admin added successfully ✅");
      navigate("/Admins");
    } catch (error) {
      console.error("Error adding admin:", error);
      alert("Failed to add admin ❌");
    }
  };

  return (
    <div className="add-admin-page" style={{ display: "flex" }}>
      <Nav />
      <div
        style={{
          flex: 1,
          marginLeft: "250px",
          minHeight: "100vh",
          background:
            "radial-gradient(1200px 600px at 10% 10%, rgba(59,130,246,0.08), transparent 60%), radial-gradient(1000px 600px at 90% 80%, rgba(168,85,247,0.07), transparent 60%), linear-gradient(135deg, #0b1022 0%, #0f172a 40%, #0b1324 100%)",
          padding: "32px",
          color: "white",
          transition: "background 0.4s ease",
        }}
      >
        <h1
          style={{
            marginBottom: "24px",
            color:"white"
            // textShadow: "0 0 10px rgba(255, 255, 255, 255)",
          }}
        >
          ➕ Add New Admin
        </h1>
        <form
          className="add-admin-form"
          onSubmit={handleSubmit}
          style={{
            maxWidth: "500px",
            background: "rgba(30,41,59,0.6)",
            padding: "24px",
            borderRadius: "16px",
            border: "1px solid rgba(148,163,184,0.18)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            boxShadow: "0 20px 60px rgba(2,6,23,0.45)",
            transition: "transform .2s ease, box-shadow .2s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 24px 70px rgba(2,6,23,0.55)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 20px 60px rgba(2,6,23,0.45)";
          }}
        >
          {["name", "email", "phone", "password", "confirmPassword"].map((field) => (
            <div key={field} style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "6px", color: "#e5e7eb" }}>
                {field === "confirmPassword" ? "Confirm Password" : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field.includes("password") ? "password" : field === "email" ? "email" : "text"}
                name={field}
                value={inputs[field]}
                onChange={handleChange}
                placeholder={`Enter ${field.replace("confirmPassword", "confirm password")}`}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid rgba(148,163,184,0.25)",
                  background: "linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.65))",
                  color: "#fff",
                  outline: "none",
                  transition: "border-color .15s ease, box-shadow .15s ease",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid rgba(59,130,246,0.55)";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid rgba(148,163,184,0.25)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button type="submit" style={btnPrimary}>
              Add Admin
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin-management")}
              style={btnSecondary}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const btnPrimary = {
  background:
    "linear-gradient(135deg, rgba(37,99,235,0.95), rgba(30,64,175,0.95))",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 10px 24px rgba(30,64,175,0.35)",
  transition: "transform .15s ease, box-shadow .15s ease, background .15s ease",
};
const btnSecondary = {
  background: "rgba(100,116,139,0.85)",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "transform .15s ease, box-shadow .15s ease, background .15s ease",
};

// interactive button effects
btnPrimary.onMouseOver = (e) => {
  e.currentTarget.style.transform = "translateY(-1px)";
  e.currentTarget.style.boxShadow = "0 12px 26px rgba(30,64,175,0.45)";
};
btnPrimary.onMouseOut = (e) => {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = "0 10px 24px rgba(30,64,175,0.35)";
};
btnSecondary.onMouseOver = (e) => {
  e.currentTarget.style.transform = "translateY(-1px)";
  e.currentTarget.style.boxShadow = "0 8px 18px rgba(2,6,23,0.4)";
};
btnSecondary.onMouseOut = (e) => {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = "none";
};

export default AddAdmin;
