import { Routes, Route } from "react-router-dom";

// Customer pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";

// Components
import Navbar from "./components/Navbar";
import ReviewSection from "./components/reviews/ReviewSection";

// Admin pages
import AdminCustomers from "./pages/AdminCustomers";
import CustomerDetails from "./pages/CustomerDetails";
import ManageProducts from "./pages/ManageProducts";
import Dashboard from "./pages/admin/Dashboard";
import AdminReviews from "./pages/admin/Reviews";
import Inquiries from "./pages/admin/Inquiries";

// Route protection
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

// CSS
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Contact />
              <ReviewSection />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* Protected Customer Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminCustomers />} />
          <Route path="/admin/customers/:id" element={<CustomerDetails />} />
          <Route path="/admin/products" element={<ManageProducts />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/inquiries" element={<Inquiries />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
