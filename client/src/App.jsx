import { Routes, Route } from "react-router-dom";

// Customer pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import CategoryProducts from "./pages/CategoryProducts";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import MyInquiries from "./pages/MyInquiries";

// Shopping pages
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";

// Components
import Navbar from "./components/Navbar";
import ReviewSection from "./components/reviews/ReviewSection";
import AdminLayout from "./components/AdminLayout";

// Admin pages
import AdminCustomers from "./pages/AdminCustomers";
import CustomerDetails from "./pages/CustomerDetails";
import ManageProducts from "./pages/ManageProducts";
import ManageCategories from "./pages/ManageCategories";
import Dashboard from "./pages/admin/Dashboard";
import ManageDashboard from "./pages/admin/ManageDashboard";
import AdminReviews from "./pages/admin/Reviews";
import Inquiries from "./pages/admin/Inquiries";
import ManageOrders from "./pages/admin/ManageOrders";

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
        {/* CUSTOMER WEBSITE */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />

        <Route path="/categories" element={<Categories />} />

        {/* Products of selected category */}
        <Route path="/categories/:id" element={<CategoryProducts />} />

        <Route path="/products/:id" element={<ProductDetails />} />

        <Route path="/reviews" element={<ReviewSection />} />

        <Route path="/contact" element={<Contact />} />

        {/* SHOPPING PAGES */}

        <Route path="/cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/orders" element={<Orders />} />

        {/* PROTECTED CUSTOMER PAGES */}

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />

          {/* Customer My Inquiries */}
          <Route path="/my-inquiries" element={<MyInquiries />} />
        </Route>

        {/* ADMIN WEBSITE MANAGEMENT */}

        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />

            <Route
              path="/admin/manage-dashboard"
              element={<ManageDashboard />}
            />

            <Route path="/admin/products" element={<ManageProducts />} />

            <Route path="/admin/categories" element={<ManageCategories />} />

            <Route path="/admin/orders" element={<ManageOrders />} />

            <Route path="/admin" element={<AdminCustomers />} />

            <Route path="/admin/customers/:id" element={<CustomerDetails />} />

            <Route path="/admin/reviews" element={<AdminReviews />} />

            <Route path="/admin/inquiries" element={<Inquiries />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
