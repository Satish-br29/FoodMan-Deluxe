import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import DineOutPage from "./pages/DineOutPage";
import OffersPage from "./pages/OffersPage";
import AdminPage from "./pages/AdminPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import AdminConfigPage from "./pages/admin/AdminConfigPage";
import AdminActivityPage from "./pages/admin/AdminActivityPage";
import AddressPage from "./pages/profile/AddressPage";
import PaymentPage from "./pages/profile/PaymentPage";
import WalletPage from "./pages/profile/WalletPage";
import SettingsPage from "./pages/profile/SettingsPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<LoginPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/orders/:id" element={<OrdersPage />} />
                <Route path="/dine-out" element={<DineOutPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route element={<ProtectedRoute allowedRoles={["admin", "delivery"]} />}>
                  <Route path="/admin" element={<AdminPage />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                  <Route path="/admin/settings" element={<AdminSettingsPage />} />
                  <Route path="/admin/config" element={<AdminConfigPage />} />
                  <Route path="/admin/activity" element={<AdminActivityPage />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={["customer", "admin"]} />}>
                  <Route path="/profile/addresses" element={<AddressPage />} />
                  <Route path="/profile/payments" element={<PaymentPage />} />
                  <Route path="/profile/wallet" element={<WalletPage />} />
                  <Route path="/profile/settings" element={<SettingsPage />} />
                </Route>
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: "#1e1e3a",
                color: "#e8e8f0",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "0.9rem",
              },
            }}
          />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
