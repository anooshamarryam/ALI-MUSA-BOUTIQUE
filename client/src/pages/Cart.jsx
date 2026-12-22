import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getCart,
  removeFromCart,
  updateCartQuantity,
} from "../services/shoppingService";

import CartItem from "../components/CartItem";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyItem, setBusyItem] = useState(null);

  const loadCart = async () => {
    try {
      setError("");

      const response = await getCart();

      setCartItems(response?.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (productId, size) => {
    const itemKey = `${productId}-${size}`;

    try {
      setBusyItem(itemKey);

      await removeFromCart(productId, size);

      await loadCart();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to remove this item.");
    } finally {
      setBusyItem(null);
    }
  };

  const handleQuantityChange = async (productId, quantity, size) => {
    const itemKey = `${productId}-${size}`;

    try {
      setBusyItem(itemKey);

      await updateCartQuantity(productId, quantity, size);

      await loadCart();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update quantity.");
    } finally {
      setBusyItem(null);
    }
  };

  const total = cartItems.reduce((sum, item) => {
    return sum + Number(item.product?.price || 0) * item.quantity;
  }, 0);

  const itemCount = cartItems.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  if (loading) {
    return (
      <div className="cart-page">
        <p>Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page-header">
        <p className="cart-eyebrow">YOUR SELECTION</p>
        <h1>My Shopping Cart</h1>
        <p>Review your selected items before checkout.</p>
      </div>

      {error && <p className="cart-error">{error}</p>}

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Discover something beautiful for your wardrobe.</p>

          <Link to="/products" className="cart-shop-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-panel">
            <div className="cart-items-heading">
              <h2>Your Items</h2>
              <span className="cart-item-count">{itemCount} items</span>
            </div>

            <div className="cart-items-list">
              {cartItems.map((item) => {
                const itemKey = `${item.product?._id}-${item.size}`;

                return (
                  <div className="cart-item-wrapper" key={item._id || itemKey}>
                    <CartItem
                      item={item}
                      onRemove={handleRemove}
                      onQuantityChange={handleQuantityChange}
                      updating={busyItem === itemKey}
                      removing={busyItem === itemKey}
                    />
                  </div>
                );
              })}
            </div>

            <Link to="/products" className="cart-continue-link">
              ← Continue Shopping
            </Link>
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>Rs. {total.toLocaleString("en-PK")}</span>
            </div>

            <div className="cart-summary-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="cart-summary-divider"></div>

            <div className="cart-summary-total">
              <span>Total</span>
              <strong>Rs. {total.toLocaleString("en-PK")}</strong>
            </div>

            <Link to="/checkout" className="cart-checkout-button">
              Proceed to Checkout
            </Link>

            <p className="cart-summary-note">
              Your selected sizes will be checked again when your order is
              placed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
