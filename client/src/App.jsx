// client/src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageProducts from "./pages/Admin/ManageProducts";
import ManageOrders from "./pages/Admin/ManageOrders";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";

// Import Context Providers
import { AuthProvider } from "./contexts/AuthContext"; // Correct import
import { CartProvider } from "./contexts/CartContext"; // Correct import

function App() {
  return (
    <Router>
      {/* Wrap the entire application with AuthProvider and then CartProvider */}
      <AuthProvider>
        <CartProvider>
          <Header />
          <main style={{ minHeight: "calc(100vh - 120px)" }}>
            {" "}
            {/* Adjust minHeight based on Header/Footer */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes for authenticated users */}
              <Route element={<PrivateRoute />}>
                <Route path="/checkout" element={<Checkout />} />
                {/* Add other user-specific routes here, e.g., /profile, /orders */}
              </Route>

              {/* Protected Routes for admin users */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<ManageProducts />} />
                <Route path="/admin/orders" element={<ManageOrders />} />
                {/* Add other admin-specific routes here */}
              </Route>

              {/* Add a 404 Not Found page */}
              <Route path="*" element={<div>404 Not Found</div>} />
            </Routes>
          </main>
          <Footer />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
