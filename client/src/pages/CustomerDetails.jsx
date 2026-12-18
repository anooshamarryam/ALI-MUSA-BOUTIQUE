import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./CustomerDetails.css";

function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        setCustomer(response.data.user || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load customer details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  if (loading) {
    return <h2>Loading customer details...</h2>;
  }

  if (error) {
    return (
      <div className="customer-details-page">
        <h2>Error</h2>
        <p>{error}</p>
        <button
          className="back-dashboard-btn"
          onClick={() => navigate("/admin")}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!customer) {
    return <h2>Customer not found.</h2>;
  }

  return (
    <div className="customer-details-page">
      <header className="details-header">
        <h1>ALI MUSA BOUTIQUE</h1>
        <p>ADMIN PANEL / CUSTOMER DETAILS</p>
      </header>

      <div className="details-card">
        <h2>Customer Information</h2>

        <div className="detail-row">
          <strong>Customer Name</strong>
          <span>{customer.name}</span>
        </div>

        <div className="detail-row">
          <strong>Email Address</strong>
          <span>{customer.email}</span>
        </div>

        <div className="detail-row">
          <strong>Account Role</strong>
          <span>{customer.role}</span>
        </div>

        <div className="detail-row">
          <strong>Account Status</strong>
          <span>
            <span
              className={
                customer.isActive
                  ? "detail-status active"
                  : "detail-status inactive"
              }
            >
              {customer.isActive ? "Active" : "Inactive"}
            </span>
          </span>
        </div>

        <div className="detail-row">
          <strong>Customer ID</strong>
          <span>{customer._id}</span>
        </div>

        <button
          className="back-dashboard-btn"
          onClick={() => navigate("/admin")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default CustomerDetails;
