
// export default TShirtForm;

// frontend/src/components/TShirtForm.js
import React, { useState } from "react";
import api from "../api/api";

export default function TShirtForm() {
  const [formData, setFormData] = useState({
    name: "",
    color: "#ffffff",
    sizeLabel: "M",
    frontText: "",
    backText: "",
    frontImage: null,
    backImage: null,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageUpload = (e, sideKey) =>
    setFormData({ ...formData, [sideKey]: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("color", formData.color);
    data.append("sizeLabel", formData.sizeLabel);
    data.append("frontText", formData.frontText);
    data.append("backText", formData.backText);
    if (formData.frontImage) data.append("frontTexture", formData.frontImage);
    if (formData.backImage) data.append("backTexture", formData.backImage);

    try {
      await api.createTShirt(data);
      alert("✅ T-shirt added!");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("⚠️ Failed to add T-shirt");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input
        name="color"
        type="color"
        value={formData.color}
        onChange={handleChange}
      />
      <input
        name="sizeLabel"
        placeholder="Size (S/M/L)"
        onChange={handleChange}
        required
      />
      <input name="frontText" placeholder="Front Text" onChange={handleChange} />
      <input name="backText" placeholder="Back Text" onChange={handleChange} />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageUpload(e, "frontImage")}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageUpload(e, "backImage")}
      />
      <button type="submit">Add T-Shirt</button>
    </form>
  );
}