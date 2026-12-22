import { useEffect, useState } from "react";
import api from "../../services/api";

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all customer orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/orders/admin/all");

      const ordersData = Array.isArray(response.data)
        ? response.data
        : response.data.orders || [];

      setOrders(ordersData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (orderId, newStatus) => {
    const confirmed = window.confirm(
      `Are you sure you want to change this order status to ${newStatus}?`,
    );

    if (!confirmed) return;

    try {
      setUpdatingId(orderId);
      setError("");
      setMessage("");

      await api.put(`/orders/admin/${orderId}/status`, {
        status: newStatus,
      });

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order,
        ),
      );

      setMessage(`Order status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update order status.");
    } finally {
      setUpdatingId("");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "order-status-pending";

      case "Processing":
        return "order-status-processing";

      case "Shipped":
        return "order-status-shipped";

      case "Delivered":
        return "order-status-delivered";

      case "Cancelled":
        return "order-status-cancelled";

      default:
        return "";
    }
  };

  if (loading) {
    return (
      <main className="manage-orders-page">
        <h2>Loading Orders...</h2>
      </main>
    );
  }

  return (
    <main className="manage-orders-page">
      <div className="manage-orders-header">
        <div>
          <span className="orders-eyebrow">ORDER MANAGEMENT</span>

          <h1>Manage Orders</h1>

          <p>View customer orders and update their delivery status.</p>
        </div>

        <button
          className="orders-refresh-button"
          onClick={fetchOrders}
          disabled={loading}
        >
          Refresh Orders
        </button>
      </div>

      {message && <div className="orders-success-message">{message}</div>}

      {error && <div className="orders-error-message">{error}</div>}

      <div className="orders-summary">
        <div className="orders-summary-card">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="orders-summary-card">
          <span>Pending Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Pending").length}
          </strong>
        </div>

        <div className="orders-summary-card">
          <span>Shipped Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Shipped").length}
          </strong>
        </div>

        <div className="orders-summary-card">
          <span>Delivered Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Delivered").length}
          </strong>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty-message">
          <h3>No Orders Found</h3>
          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="manage-orders-list">
          {orders.map((order) => (
            <article className="manage-order-card" key={order._id}>
              <div className="manage-order-top">
                <div>
                  <span className="manage-order-label">ORDER ID</span>

                  <h2>#{order._id.slice(-8).toUpperCase()}</h2>

                  <p>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString()
                      : "Date unavailable"}
                  </p>
                </div>

                <span
                  className={`manage-order-status ${getStatusClass(
                    order.status,
                  )}`}
                >
                  {order.status || "Pending"}
                </span>
              </div>

              <div className="manage-order-customer">
                <h3>Customer Information</h3>

                <p>
                  <strong>Name:</strong> {order.user?.name || "Customer"}
                </p>

                <p>
                  <strong>Email:</strong> {order.user?.email || "Not available"}
                </p>

                <p>
                  <strong>Delivery Address:</strong>{" "}
                  {order.address || "Not available"}
                </p>
              </div>

              <div className="manage-order-products">
                <h3>Ordered Products</h3>

                {order.items?.length > 0 ? (
                  order.items.map((item, index) => (
                    <div
                      className="manage-order-product"
                      key={item._id || `${order._id}-${index}`}
                    >
                      <div>
                        <strong>
                          {item.name || item.product?.name || "Product"}
                        </strong>

                        <p>
                          Size: {item.size || "N/A"} | Quantity: {item.quantity}
                        </p>
                      </div>

                      <strong>
                        Rs.{" "}
                        {(
                          Number(item.price || 0) * Number(item.quantity || 0)
                        ).toLocaleString()}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>No product details available.</p>
                )}
              </div>

              <div className="manage-order-payment">
                <p>
                  <strong>Payment Method:</strong>{" "}
                  {order.paymentMethod || "Not available"}
                </p>

                <p>
                  <strong>Payment Status:</strong>{" "}
                  {order.paymentStatus || "Pending"}
                </p>

                <h3>
                  Total: Rs. {Number(order.totalAmount || 0).toLocaleString()}
                </h3>
              </div>

              <div className="manage-order-update">
                <label htmlFor={`status-${order._id}`}>
                  Update Order Status
                </label>

                <select
                  id={`status-${order._id}`}
                  value={order.status || "Pending"}
                  disabled={
                    updatingId === order._id || order.status === "Cancelled"
                  }
                  onChange={(e) =>
                    handleStatusChange(order._id, e.target.value)
                  }
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                {updatingId === order._id && (
                  <small>Updating order status...</small>
                )}

                {order.status === "Cancelled" && (
                  <small>This order has been cancelled.</small>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default ManageOrders;
