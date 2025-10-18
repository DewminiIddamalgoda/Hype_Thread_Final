// App.js
import "./App.css";
import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

/* Authentication Components */
import UserLogin from "./components/UserLogin";
import UserRegister from "./components/UserRegister";
import UserHome from "./components/UserHome";

/* Landing */
import Homepage from "./Homepage";
import LoginChoice from "./components/LoginChoice/LoginChoice";
import AboutUs from "./components/aboutUs.jsx";

/* Admin */
import AdminHome from "./components/adminhome/adminHome";
import Admins from "./components/adminsdetails/admins";
import AddAdmin from "./components/addAdmin/addAdmin";
import UpdateAdmin from "./components/updateAdmin/updateAdmin";
import DeleteAdmin from "./components/deleteAdmin/deleteAdmin";
import AdminLogin from "./components/adminlogin/adminlogin";

/* Supplier */
import SupplierHub from "./components/supplierhub/supplierHub";
import SupplierHome from "./components/supplierhome/supplierHome";
import Suppliers from "./components/suppliersdetails/suppliers";
import AddSupplier from "./components/addSupplier/addSupplier";
import UpdateSupplier from "./components/updateSupplier/updateSupplier";
import UpdateSSupplier from "./components/updateSupplier/updateSSupplier";
import DeleteSupplier from "./components/deleteSupplier/deleteSupplier";
import SupplierOrders from "./components/supplierOrders/supplierOrders";
import SupplierSOrders from "./components/supplierOrders/supplierSOrders";
import PlaceOrder from "./components/placeOrder/placeOrder";
import SupplierHistory from "./components/supplierHistory/supplierHistory";
import SupplierSHistory from "./components/supplierHistory/supplierSHistory";
import SupplierAnalytics from "./components/supplierAnalytics/supplierAnalytics";
import SupplierCommunity from "./components/supplierCommunity/supplierCommunity";
import SupplierSCommunity from "./components/supplierCommunity/supplierSCommunity";
import SupplierLogin from "./components/supplierlogin/supplierLogin";
import SupplierProfile from "./components/supplierProfile/supplierProfile";

/* Support Portal Pages */
import FAQPage from "./pages/FAQPage.js";
import ComplaintForm from "./pages/ComplaintForm.js";
import AdminComplaints from "./pages/AdminComplaints.js";
import ReviewPage from "./pages/ReviewPage.js";
import UserComplaints from "./pages/UserComplaints.js";
import AdminReviews from "./pages/AdminReviews.js";

/* T-Shirt Customizer Pages */
import TShirtCustomizerPage from "./pages/TShirtCustomizerPage";
import AdminDashboard from "./components/AdminDashboard";
import CustomerDashboard from "./components/CustomerDashboard";

/* Product Management Pages */
import ProductCatalog from "./ProductCatalog";
import Inventory from "./Inventory";
import OrderManagement from "./components/OrderManagement";

/* Cart Management Pages */
import CartManagement from "./components/cart/CartManagement";
import AddToCartForm from "./components/cart/AddToCartForm";

/* ✅ Product Pages */
import GrayShirt from "./products/GrayShirt";
import AutumnDress from "./products/AutumnDress";
import WhiteShoes from "./products/WhiteShoes";
import CargoPant from "./products/CargoPant";

export default function App() {
  return <AppContent />;
}

function AppContent() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authStep, setAuthStep] = useState("authenticated");

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      setAuthStep("authenticated");
    }
  }, []);

  const AuthWrapper = ({ children }) => {
    if (authStep === "register") {
      return <UserRegister onRegistered={() => setAuthStep("login")} />;
    }

    if (authStep === "login") {
      return (
        <UserLogin
          onLogin={(userData) => {
            setUser(userData);
            setAuthStep("authenticated");
          }}
          onSwitchToRegister={() => setAuthStep("register")}
        />
      );
    }

    return children;
  };

  const MainAppRoutes = () => (
    <Routes>
      {/* Landing */}
      <Route path="/" element={<Homepage />} />
      <Route path="/login-choice" element={<LoginChoice />} />
      <Route
        path="/userlogin"
        element={
          <UserLogin
            onLogin={(userData) => {
              setUser(userData);
              setAuthStep("authenticated");
              navigate("/userhome");
            }}
            onSwitchToRegister={() => setAuthStep("register")}
          />
        }
      />
      <Route
        path="/userregister"
        element={
          <UserRegister
            onRegistered={() => {
              navigate("/userlogin");
            }}
          />
        }
      />
      <Route path="/userhome" element={<UserHome />} />
      <Route path="/AboutUS" element={<AboutUs />} />
      

      {/* T-Shirt Customizer */}
      <Route path="/customizer" element={<TShirtCustomizerPage />} />
      <Route path="/tshirt-admin" element={<AdminDashboard />} />
      <Route path="/my-designs" element={<CustomerDashboard />} />

      {/* Product Management */}
      <Route path="/product-catalog" element={<ProductCatalog />} />
      <Route path="/inventory" element={<Inventory />} />
      <Route path="/order-management" element={<OrderManagement />} />

      {/* ✅ Add these product routes */}
      <Route path="/products/gray-shirt" element={<GrayShirt />} />
      <Route path="/products/autumn-dress" element={<AutumnDress />} />
      <Route path="/products/white-shoe" element={<WhiteShoes />} />
      <Route path="/products/cargo-pant" element={<CargoPant />} />

      {/* Cart Management */}
      <Route path="/cart" element={<CartManagement />} />
      <Route path="/cart/add" element={<AddToCartForm />} />

      {/* Admin */}
      <Route path="/adminlogin" element={<AdminLogin />} />
      <Route path="/admin/home" element={<AdminHome />} />
      <Route path="/admin-management" element={<Admins />} />
      <Route path="/Admins" element={<Admins />} />
      <Route path="/addAdmin" element={<AddAdmin />} />
      <Route path="/Admins/:id" element={<UpdateAdmin />} />
      <Route path="/updateAdmin/:id" element={<UpdateAdmin />} />
      <Route path="/Admins/:id/delete" element={<DeleteAdmin />} />
      <Route path="/deleteAdmin/:id" element={<DeleteAdmin />} />

      {/* Suppliers */}
      <Route path="/supplierlogin" element={<SupplierLogin />} />
      <Route path="/supplier/profile" element={<SupplierProfile />} />
      <Route path="/suppliers" element={<SupplierHub />} />
      <Route path="/suppliers/list" element={<Suppliers />} />
      <Route path="/supplier/home" element={<SupplierHome />} />
      <Route path="/supplier/add" element={<AddSupplier />} />
      <Route path="/supplier/:id" element={<UpdateSupplier />} />
      <Route path="/supplierS/:id" element={<UpdateSSupplier />} />
      <Route path="/supplier/:id/delete" element={<DeleteSupplier />} />
      <Route path="/supplier/:id/orders" element={<SupplierOrders />} />
      <Route path="/supplierS/:id/orders" element={<SupplierSOrders />} />
      <Route path="/supplier/:id/place-order" element={<PlaceOrder />} />
      <Route path="/supplier/:id/history" element={<SupplierHistory />} />
      <Route path="/supplierS/:id/history" element={<SupplierSHistory />} />
      <Route path="/supplier/analytics" element={<SupplierAnalytics />} />
      <Route path="/supplier/community" element={<SupplierCommunity />} />
      <Route path="/supplierS/community" element={<SupplierSCommunity />} />

      {/* Support Portal */}
      <Route path="/faqs" element={<FAQPage />} />
      <Route path="/complaints/new" element={<ComplaintForm />} />
      <Route path="/complaints/mine" element={<UserComplaints />} />
      <Route path="/admin/complaints" element={<AdminComplaints />} />
      <Route path="/reviews" element={<ReviewPage />} />
      <Route path="/admin/reviews" element={<AdminReviews />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  return (
    <AuthWrapper>
      <MainAppRoutes />
    </AuthWrapper>
  );
}
