import React, { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { HelmetProvider } from 'react-helmet-async';

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Wishlist from "@/pages/Wishlist";
import Orders from "@/pages/Orders";
import Profile from "@/pages/Profile";
import CustomAuthPage from "@/pages/CustomAuthPage";
import CheckoutShipping from "@/pages/CheckoutShipping";
import CheckoutPayment from "@/pages/CheckoutPayment";
import OrderSuccess from "@/pages/OrderSuccess";
import Sales from "@/pages/Sales";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const AuthContext = React.createContext();

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for session_id in URL fragment
    const hash = window.location.hash;
    if (hash && hash.includes('session_id=')) {
      const sessionId = hash.split('session_id=')[1].split('&')[0];
      handleAuth(sessionId);
      // Clean URL
      window.history.replaceState(null, '', window.location.pathname);
    } else {
      // Check existing session
      checkAuth();
    }
  }, []);

  const handleAuth = async (sessionId) => {
    try {
      const response = await axios.post(`${API}/auth/session?session_id=${sessionId}`, {}, {
        withCredentials: true
      });
      setUser(response.data.user);
      toast.success("تم تسجيل الدخول بنجاح!");
    } catch (error) {
      console.error("Auth error:", error);
      toast.error("فشل تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    try {
      const response = await axios.get(`${API}/auth/me`, {
        withCredentials: true
      });
      setUser(response.data);
    } catch (error) {
      console.log("Not authenticated");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, {
        withCredentials: true
      });
      setUser(null);
      toast.success("تم تسجيل الخروج بنجاح");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      <HelmetProvider>
        <div className="App">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<CustomAuthPage />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout/shipping" element={<CheckoutShipping />} />
              <Route path="/checkout/payment" element={<CheckoutPayment />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
            </Routes>
          </BrowserRouter>
          <Toaster position="top-center" richColors />
        </div>
      </HelmetProvider>
    </AuthContext.Provider>
  );
}

export default App;