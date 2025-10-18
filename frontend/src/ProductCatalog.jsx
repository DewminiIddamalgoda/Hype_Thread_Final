import React, { useEffect, useState } from "react";
import Nav from "./NavBar_Dev";
import "./ProductCatalog.css";

const API_URL = "http://localhost:5000/api/product";

function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    category: "",
    subCategory: "",
    brand: "",
    price: "",
    discountPrice: "",
    currency: "USD",
    stockQuantity: "",
    sizes: [],
    colors: [],
    image: null, // new field for file upload
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();

      // Ensure data is always an array
      const dataArray = Array.isArray(data) ? data : [];
      const safeData = dataArray.map((product) => ({
        ...product,
        sizes: Array.isArray(product.sizes) ? product.sizes : [],
        colors: Array.isArray(product.colors) ? product.colors : [],
      }));

      setProducts(safeData);
    } catch (error) {
      console.error("Error fetching products:", error);
      // Set empty array on error
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(newProduct).forEach(([key, value]) => {
        if (key === "image" && value instanceof File) {
          formData.append("image", value);
        } else if (Array.isArray(value)) {
          value.forEach((v) => formData.append(key, v));
        } else {
          formData.append(key, value);
        }
      });

      const res = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to save product");

      setNewProduct({
        name: "",
        description: "",
        category: "",
        subCategory: "",
        brand: "",
        price: "",
        discountPrice: "",
        currency: "USD",
        stockQuantity: "",
        sizes: [],
        colors: [],
        image: null,
      });
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  // Edit
  const handleEdit = (product) => {
    setNewProduct(product);
    setEditingId(product._id);
  };

  return (
    <div className="product-catalog-container">
      <Nav />

      <main className="product-catalog-main">
        <div className="top-line" />
        <h1 className="catalog-header">Product Catalog (CRUD)</h1>

        <div className="card">
          <form onSubmit={handleSubmit} className="product-form">
            <label>Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={newProduct.name}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="input-field"
            />

            <label>Description</label>
            <textarea
              placeholder="Enter product description"
              value={newProduct.description}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
              className="input-field"
            />

            <label>Category</label>
            <select
              value={newProduct.category}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
              className="select-field"
            >
              <option value="">Select Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
              <option value="Accessories">Accessories</option>
            </select>

            <label>SubCategory</label>
            <select
              value={newProduct.subCategory}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, subCategory: e.target.value })
              }
              className="select-field"
            >
              <option value="">Select SubCategory</option>
              <option value="T-Shirt">T-Shirt</option>
              <option value="Jeans">Jeans</option>
              <option value="Sneakers">Sneakers</option>
              <option value="Hats">Hats</option>
              <option value="Jackets">Jackets</option>
              <option value="Accessories">Accessories</option>
            </select>

            <label>Brand</label>
            <select
              value={newProduct.brand}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, brand: e.target.value })
              }
              className="select-field"
            >
              <option value="">Select Brand</option>
              <option value="UrbanFit">UrbanFit</option>
              <option value="StreetWear">StreetWear</option>
              <option value="ClassicLine">ClassicLine</option>
              <option value="TrendHub">TrendHub</option>
            </select>

            <label>Price</label>
            <input
              type="number"
              placeholder="Enter price"
              value={newProduct.price}
              required
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              className="input-field"
            />

            <label>Discount Price</label>
            <input
              type="number"
              placeholder="Enter discount price"
              value={newProduct.discountPrice}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  discountPrice: e.target.value,
                })
              }
              className="input-field"
            />

            <label>Currency</label>
            <input
              type="text"
              placeholder="USD"
              value={newProduct.currency}
              onChange={(e) =>
                setNewProduct({ ...newProduct, currency: e.target.value })
              }
              className="input-field"
            />

            <label>Stock Quantity</label>
            <input
              type="number"
              placeholder="Enter stock quantity"
              value={newProduct.stockQuantity}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  stockQuantity: e.target.value,
                })
              }
              className="input-field"
            />

            <label>Available Sizes</label>
            <select
              multiple
              value={newProduct.sizes}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  sizes: Array.from(e.target.selectedOptions, (o) => o.value),
                })
              }
              className="multi-select"
            >
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>

            <label>Available Colors</label>
            <select
              multiple
              value={newProduct.colors}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  colors: Array.from(e.target.selectedOptions, (o) => o.value),
                })
              }
              className="multi-select"
            >
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="Green">Green</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Yellow">Yellow</option>
            </select>

            <label>Upload Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.files[0] })
              }
              className="input-field"
            />

            <button type="submit" className="submit-btn">
              {editingId ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>

        {/* Products Table */}
        <div className="card" style={{ marginTop: 24 }}>
          <h2>Products</h2>
          {products.length === 0 ? (
            <p>No products available</p>
          ) : (
            <div className="table-wrapper">
              <table className="products-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>SubCategory</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Stock</th>
                  <th>Sizes</th>
                  <th>Colors</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p._id} className={i % 2 === 0 ? "even-row" : ""}>
                    <td>{p.name}</td>
                    <td>{p.description}</td>
                    <td>{p.category}</td>
                    <td>{p.subCategory}</td>
                    <td>{p.brand}</td>
                    <td>{p.price}</td>
                    <td>{p.discountPrice}</td>
                    <td>{p.stockQuantity}</td>
                    <td>{p.sizes.join(", ")}</td>
                    <td>{p.colors.join(", ")}</td>
                    <td>
                      {p.images && p.images.length > 0 && (
                        <img
                          src={`http://localhost:5001${p.images[0]}`}
                          alt={p.name}
                          width="60"
                        />
                      )}
                    </td>
                    <td>
                      <button className="btn-edit" onClick={() => handleEdit(p)}>
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(p._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default ProductCatalog;
