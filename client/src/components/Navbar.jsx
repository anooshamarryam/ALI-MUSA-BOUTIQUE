import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">

      <h2>ALI MUSA BOUTIQUE</h2>

      <div className="nav-links">

        <Link to="/cart">Cart</Link>

        <Link to="/wishlist">Wishlist</Link>

        <Link to="/checkout">Checkout</Link>

        <Link to="/orders">My Orders</Link>

      </div>

    </nav>
  );
}
