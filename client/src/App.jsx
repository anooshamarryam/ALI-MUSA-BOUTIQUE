
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import Wishlist from "./pages/Wishlist.jsx";

import Navbar from "./components/Navbar.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Navbar />

        <h1>ALI MUSA BOUTIQUE</h1>

        <p>Welcome to ALI MUSA BOUTIQUE!</p>

        <Routes>
          <Route path="/" element={<Cart />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/wishlist" element={<Wishlist />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/orders" element={<Orders />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
