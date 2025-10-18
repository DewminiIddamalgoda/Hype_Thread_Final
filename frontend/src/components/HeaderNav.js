// frontend/src/components/HeaderNav.js
import React from "react";
import { NavLink } from "react-router-dom";
import "./HeaderNav.css";

function SegBtn({ to, icon, label }) {
  const onMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    el.style.setProperty("--mx", `${x}px`);
  };

  return (
    <NavLink
      to={to}
      className={({ isActive }) => `seg-btn${isActive ? " active" : ""}`}
      onMouseMove={onMouseMove}
    >
      <span className="emoji" aria-hidden>{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function HeaderNav() {
  return (
    <header className="top-nav">
      <div className="segmented">
        <SegBtn to="/customizer" icon="🛠️" label="Customizer" />
        <SegBtn to="/admin" icon="🧑‍💼" label="Admin" />
        <SegBtn to="/my-tshirts" icon="👕" label="My T-Shirts" />
      </div>
    </header>
  );
}
