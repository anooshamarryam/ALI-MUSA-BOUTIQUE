import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/login");
  };

  return (
    <header className="luxury-navbar">
      <Link to="/" className="brand-logo">
        <span className="brand-main">ALI MUSA</span>
        <span className="brand-sub">B O U T I Q U E</span>
      </Link>

      <nav className="luxury-nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Shop</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/orders">My Orders</Link>
      </nav>

      <div className="navbar-account">
        {!loading && !user && (
          <Link to="/login" className="login-button">
            Login / Register
          </Link>
        )}

        {!loading && user && (
          <div className="account-dropdown">
            <button
              className="account-trigger"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
            >
              <span className="account-avatar">
                {(user.name || user.fullName || "U").charAt(0).toUpperCase()}
              </span>

              <span>{user.name || user.fullName || "My Account"}</span>

              <span className="dropdown-arrow">{dropdownOpen ? "▲" : "▼"}</span>
            </button>

            {dropdownOpen && (
              <div className="account-menu">
                <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                  My Profile
                </Link>

                <Link to="/orders" onClick={() => setDropdownOpen(false)}>
                  My Orders
                </Link>

                <Link to="/my-inquiries" onClick={() => setDropdownOpen(false)}>
                  My Inquiries
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}

                <button className="logout-button" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
