import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getMyOrders } from "../services/shoppingService";
import { SERVER_URL } from "../services/api";

const trackingSteps = ["Pending", "Processing", "Shipped", "Delivered"];

export default function Orders() {
  const location = useLocation();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-PK", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-PK");
  };

  const getTrackingIndex = (status) => {
    return trackingSteps.indexOf(status);
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    return imagePath.startsWith("http")
      ? imagePath
      : `${SERVER_URL}/${imagePath.replace(/^\/+/, "")}`;
  };

  if (loading) {
    return (
      <main className="orders-page">
        <p className="orders-loading">Loading your orders...</p>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <header className="orders-header">
        <span className="checkout-eyebrow">ALI MUSA BOUTIQUE</span>
        <h1>My Orders</h1>
        <p>Follow your orders and stay updated on every delivery.</p>
      </header>

      {location.state?.message && (
        <div className="orders-success-message">✦ {location.state.message}</div>
      )}

      {error && <p className="orders-error">{error}</p>}

      {!error && orders.length === 0 && (
        <section className="orders-empty">
          <div className="orders-empty-icon">AM</div>
          <h2>No Orders Yet</h2>
          <p>Your next favourite piece is waiting for you.</p>
          <a href="/products" className="orders-shop-button">
            Explore Collection
          </a>
        </section>
      )}

      <div className="orders-list">
        {orders.map((order) => {
          const isCancelled = order.status === "Cancelled";
          const trackingIndex = getTrackingIndex(order.status);

          return (
            <article className="order-card" key={order._id}>
              {/* Order Header */}
              <div className="order-card-header">
                <div>
                  <span className="checkout-eyebrow">ORDER REFERENCE</span>
                  <h2>#{order._id.slice(-8).toUpperCase()}</h2>
                  <p>Placed on {formatDate(order.createdAt)}</p>
                </div>

                <span
                  className={`order-status-badge ${order.status
                    ?.toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Tracking */}
              <div className="order-tracking">
                <h3>Order Tracking</h3>

                {isCancelled ? (
                  <div className="order-cancelled-message">
                    <strong>Order Cancelled</strong>
                    <p>
                      This order has been cancelled. Please contact our support
                      team if you need assistance.
                    </p>
                  </div>
                ) : (
                  <div className="tracking-timeline">
                    {trackingSteps.map((step, index) => {
                      const completed = trackingIndex >= index;

                      return (
                        <div
                          className={`tracking-step ${
                            completed ? "completed" : ""
                          }`}
                          key={step}
                        >
                          <div className="tracking-circle">
                            {completed ? "✓" : index + 1}
                          </div>

                          <span>{step}</span>

                          {index !== trackingSteps.length - 1 && (
                            <div
                              className={`tracking-line ${
                                trackingIndex > index ? "completed" : ""
                              }`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Products */}
              <div className="order-products-section">
                <h3>Ordered Items</h3>

                {order.items?.map((item, index) => {
                  const image = getImageUrl(item.product?.image);

                  return (
                    <div
                      className="order-product-row"
                      key={`${item.product?._id || item.name}-${index}`}
                    >
                      {image ? (
                        <img
                          src={image}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="order-product-placeholder">AM</div>
                      )}

                      <div className="order-product-info">
                        <strong>{item.name}</strong>
                        <span>Size: {item.size || "N/A"}</span>
                        <span>Quantity: {item.quantity}</span>
                      </div>

                      <strong className="order-product-price">
                        Rs. {formatPrice(item.price * item.quantity)}
                      </strong>
                    </div>
                  );
                })}
              </div>

              {/* Payment and Delivery */}
              <div className="order-information-grid">
                <div>
                  <span className="checkout-eyebrow">PAYMENT DETAILS</span>

                  <p>
                    <strong>Method:</strong>{" "}
                    {order.paymentMethod || "Cash on Delivery"}
                  </p>

                  {order.transactionReference && (
                    <p>
                      <strong>Transaction Reference:</strong>{" "}
                      {order.transactionReference}
                    </p>
                  )}

                  <p>
                    <strong>Payment Status:</strong>{" "}
                    <span
                      className={`payment-status ${order.paymentStatus?.toLowerCase()}`}
                    >
                      {order.paymentStatus || "Pending"}
                    </span>
                  </p>
                </div>

                <div>
                  <span className="checkout-eyebrow">DELIVERY ADDRESS</span>
                  <p className="order-delivery-address">{order.address}</p>
                </div>
              </div>

              {/* Total */}
              <div className="order-total-row">
                <span>Total Amount</span>
                <strong>Rs. {formatPrice(order.totalAmount)}</strong>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
