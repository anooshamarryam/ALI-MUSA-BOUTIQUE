import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { checkout, getCart } from "../services/shoppingService";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [transactionReference, setTransactionReference] = useState("");

  const [cart, setCart] = useState([]);
  const [loadingCart, setLoadingCart] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await getCart();
        setCart(data?.items || []);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load your cart.",
        );
      } finally {
        setLoadingCart(false);
      }
    };

    loadCart();
  }, []);

  const subtotal = cart.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart.length) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!address.trim()) {
      setMessage("Please enter your complete delivery address.");
      return;
    }

    if (paymentMethod !== "Cash on Delivery" && !transactionReference.trim()) {
      setMessage("Please enter your payment transaction reference.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await checkout(address, {
        paymentMethod,
        transactionReference: transactionReference.trim(),
      });

      navigate("/orders", {
        state: {
          message: "Your order has been placed successfully!",
        },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Checkout failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <span className="checkout-eyebrow">ALI MUSA BOUTIQUE</span>
        <h1>Complete Your Order</h1>
        <p>
          A beautiful selection deserves an equally thoughtful delivery
          experience.
        </p>
      </header>

      <div className="checkout-layout">
        <section className="checkout-form-card">
          <form onSubmit={handleSubmit} className="checkout-form">
            {/* Delivery Details */}
            <div className="checkout-card-heading">
              <span className="checkout-step">01</span>
              <div>
                <span className="checkout-eyebrow">DELIVERY DETAILS</span>
                <h2>Shipping Information</h2>
              </div>
            </div>

            <p className="checkout-description">
              Enter your complete address so we can deliver your order safely.
            </p>

            <div className="checkout-field">
              <label htmlFor="delivery-address">
                Complete Delivery Address
              </label>

              <textarea
                id="delivery-address"
                placeholder="House number, street, area, city, postal code..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={5}
                required
              />
            </div>

            {/* Payment Methods */}
            <div className="checkout-payment-section">
              <div className="checkout-card-heading">
                <span className="checkout-step">02</span>
                <div>
                  <span className="checkout-eyebrow">SECURE PAYMENT</span>
                  <h2>Choose Payment Method</h2>
                </div>
              </div>

              <div className="checkout-payment-options">
                <label
                  className={`checkout-payment-option ${
                    paymentMethod === "Cash on Delivery" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setTransactionReference("");
                    }}
                  />
                  <span className="payment-icon">COD</span>
                  <span className="payment-option-text">
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives</small>
                  </span>
                </label>

                <label
                  className={`checkout-payment-option ${
                    paymentMethod === "Bank Transfer" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Bank Transfer"
                    checked={paymentMethod === "Bank Transfer"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-icon">BANK</span>
                  <span className="payment-option-text">
                    <strong>Bank Transfer</strong>
                    <small>Pay through your bank account</small>
                  </span>
                </label>

                <label
                  className={`checkout-payment-option ${
                    paymentMethod === "JazzCash" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="JazzCash"
                    checked={paymentMethod === "JazzCash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-icon">JC</span>
                  <span className="payment-option-text">
                    <strong>JazzCash</strong>
                    <small>Pay using JazzCash</small>
                  </span>
                </label>

                <label
                  className={`checkout-payment-option ${
                    paymentMethod === "Easypaisa" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Easypaisa"
                    checked={paymentMethod === "Easypaisa"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-icon">EP</span>
                  <span className="payment-option-text">
                    <strong>Easypaisa</strong>
                    <small>Pay using Easypaisa</small>
                  </span>
                </label>
              </div>

              {paymentMethod !== "Cash on Delivery" && (
                <div className="checkout-field payment-reference-field">
                  <label htmlFor="transaction-reference">
                    Transaction ID / Reference Number
                  </label>

                  <input
                    id="transaction-reference"
                    type="text"
                    placeholder="Enter your transaction reference"
                    value={transactionReference}
                    onChange={(e) => setTransactionReference(e.target.value)}
                    required
                  />

                  <small>
                    Complete your payment using the official payment details
                    provided by the boutique, then enter your transaction
                    reference here.
                  </small>
                </div>
              )}
            </div>

            {message && (
              <p className="checkout-feedback checkout-error" role="alert">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="checkout-submit-button"
              disabled={loading || loadingCart || cart.length === 0}
            >
              {loading ? "Placing Your Order..." : "Place Order"}
            </button>
          </form>

          <Link to="/cart" className="checkout-back-link">
            ← Return to Shopping Cart
          </Link>
        </section>

        {/* Order Summary */}
        <aside className="checkout-side-card checkout-summary-card">
          <span className="checkout-eyebrow">YOUR SELECTION</span>
          <h2>Order Summary</h2>

          {loadingCart ? (
            <p>Loading your order...</p>
          ) : cart.length === 0 ? (
            <p>Your shopping cart is empty.</p>
          ) : (
            <>
              <div className="checkout-summary-items">
                {cart.map((item) => (
                  <div
                    className="checkout-summary-item"
                    key={`${item.product?._id}-${item.size}`}
                  >
                    <div>
                      <strong>{item.product?.name || "Product"}</strong>
                      <small>
                        Size: {item.size} · Qty: {item.quantity}
                      </small>
                    </div>

                    <span>
                      Rs.{" "}
                      {(
                        (item.product?.price || 0) * item.quantity
                      ).toLocaleString("en-PK")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="checkout-summary-divider" />

              <div className="checkout-summary-total">
                <span>Total Amount</span>
                <strong>Rs. {subtotal.toLocaleString("en-PK")}</strong>
              </div>
            </>
          )}

          <div className="checkout-side-divider" />

          <div className="checkout-decoration">AM</div>

          <h3>Thank You for Choosing Us</h3>

          <p>
            Every order is important to us. We look forward to bringing elegance
            and quality to your doorstep.
          </p>

          <div className="checkout-side-note">
            <span>✦</span>
            Your order details will be available in My Orders.
          </div>
        </aside>
      </div>
    </main>
  );
}
