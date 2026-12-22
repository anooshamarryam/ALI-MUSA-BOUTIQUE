import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/inquiries/my-inquiries");

        const data = response.data;

        if (Array.isArray(data)) {
          setInquiries(data);
        } else if (Array.isArray(data.inquiries)) {
          setInquiries(data.inquiries);
        } else {
          setInquiries([]);
        }
      } catch (err) {
        console.error("My Inquiries Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load your inquiries. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString();
  };

  return (
    <div className="my-inquiries-page">
      <div className="my-inquiries-header">
        <span className="inquiries-subtitle">ALI MUSA BOUTIQUE</span>
        <h1>My Inquiries</h1>
        <p>View your messages and responses from our boutique team.</p>
      </div>

      {loading && (
        <div className="inquiries-message">Loading your inquiries...</div>
      )}

      {!loading && error && <div className="inquiries-error">{error}</div>}

      {!loading && !error && inquiries.length === 0 && (
        <div className="no-inquiries">
          <h2>No Inquiries Yet</h2>
          <p>Your submitted inquiries and their replies will appear here.</p>
        </div>
      )}

      {!loading && !error && inquiries.length > 0 && (
        <div className="inquiries-list">
          {inquiries.map((inquiry) => (
            <div className="customer-inquiry-card" key={inquiry._id}>
              <div className="customer-inquiry-top">
                <div>
                  <h2>{inquiry.subject}</h2>
                  <span className="inquiry-date">
                    Submitted: {formatDate(inquiry.createdAt)}
                  </span>
                </div>

                <span
                  className={`inquiry-status ${
                    inquiry.status === "Replied" ? "replied" : "pending"
                  }`}
                >
                  {inquiry.status || "Pending"}
                </span>
              </div>

              <div className="customer-inquiry-message">
                <h3>Your Message</h3>
                <p>{inquiry.message}</p>
              </div>

              {inquiry.adminReply ? (
                <div className="admin-reply-box">
                  <div className="admin-reply-heading">
                    <h3>Boutique Team Reply</h3>
                    <span>Official Response</span>
                  </div>

                  <p>{inquiry.adminReply}</p>

                  {inquiry.repliedAt && (
                    <small>Replied on: {formatDate(inquiry.repliedAt)}</small>
                  )}
                </div>
              ) : (
                <div className="waiting-reply">
                  <span>We're reviewing your inquiry.</span>
                  <p>Our team will respond here as soon as possible.</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
