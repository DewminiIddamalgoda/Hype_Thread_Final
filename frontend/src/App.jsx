import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OrderManagement from './components/OrderManagement';
import Homepage from "./Homepage";
import ProductCatalog from "./ProductCatalog";
import Inventory from "./Inventory";

// Product Pages
import GrayShirt from "./products/GrayShirt";
import AutumnDress from "./products/AutumnDress";
import WhiteShoes from "./products/WhiteShoes";
import CargoPant from "./products/CargoPant";

import './App.css';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* ✅ Default route - Homepage */}
          <Route path="/" element={<Homepage />} />

          {/* Product Catalog & other pages */}
          <Route path="/home" element={<Homepage />} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/ProductCatalog" element={<ProductCatalog />} />

          {/* ✅ Individual product pages */}
          <Route path="/products/gray-shirt" element={<GrayShirt />} />
          <Route path="/products/autumn-dress" element={<AutumnDress />} />
          <Route path="/products/white-shoe" element={<WhiteShoes />} />
          <Route path="/products/cargo-pant" element={<CargoPant />} />

          {/* Other pages */}
          <Route path="/orders" element={<OrderManagement />} />
          <Route path="/inventory" element={<Inventory />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
