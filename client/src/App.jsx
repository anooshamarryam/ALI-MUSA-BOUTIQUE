import { Routes, Route } from "react-router-dom";

// Authentication and customer pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Products from "./pages/Products";

// Admin pages
import AdminCustomers from "./pages/AdminCustomers";
import CustomerDetails from "./pages/CustomerDetails";
import ManageProducts from "./pages/ManageProducts";

// Route protection
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

// Khadija's module
import ReviewSection from "./components/reviews/ReviewSection";
import Contact from "./pages/Contact";
import Dashboard from "./pages/admin/Dashboard";
import AdminReviews from "./pages/admin/Reviews";
import Inquiries from "./pages/admin/Inquiries";

// CSS
import "./App.css";

// Home Page
function Home() {
  return (
    <div>
      <h1>Welcome to ALI MUSA BOUTIQUE</h1>
      <p>Your Fashion, Your Style!</p>

      <hr />

      <Contact />

      <hr />

      <ReviewSection />
    </div>
  );
}

// Main App
function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/products" element={<Products />} />

      {/* Protected Customer Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminCustomers />} />

        <Route path="/admin/customers/:id" element={<CustomerDetails />} />

        <Route path="/admin/products" element={<ManageProducts />} />

        {/* Khadija's Admin Routes */}
        <Route path="/admin/dashboard" element={<Dashboard />} />

        <Route path="/admin/reviews" element={<AdminReviews />} />

        <Route path="/admin/inquiries" element={<Inquiries />} />
      </Route>
    </Routes>
  );
}

export default App;
