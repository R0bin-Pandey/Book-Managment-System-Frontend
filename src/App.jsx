import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import BookDetail from "./screens/BookDetail";
import CartScreen from "./screens/CartScreen";
import OrdersScreen from "./screens/OrdersScreen";

// Navbar
function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="flex justify-between items-center bg-gradient-to-r from-blue-600 to-white px-6 py-4 text-white shadow-lg sticky top-0 z-50 transition-colors">
      <div className="text-2xl font-bold">📚 BookStore</div>
      <div className="flex items-center space-x-4">
        {user?.role === "buyer" && <a href="/cart">Cart</a>}
        <a href="/orders">Orders</a>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

// Protected Layout
function ProtectedLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/book/:id" element={<BookDetail />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/orders" element={<OrdersScreen />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/*" element={<ProtectedLayout />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
