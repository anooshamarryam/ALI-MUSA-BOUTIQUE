import { useEffect, useState } from "react";
import api from "../../services/api";
import "../../App.css";

function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [replies, setReplies] = useState({});
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/inquiries");
      setInquiries(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch inquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleReplyChange = (id, value) => {
    setReplies((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleReply = async (id) => {
    const adminReply = replies[id]?.trim();

    if (!adminReply) {
      setError("Please write a reply first.");
      setMessage("");
      return;
    }

    try {
      setSendingId(id);
      setError("");
      setMessage("");

      const response = await api.put(`/inquiries/${id}/reply`, { adminReply });

      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? response.data.inquiry : item)),
      );

      setReplies((prev) => ({
        ...prev,
        [id]: "",
      }));

      setMessage("Reply sent successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reply.");
    } finally {
      setSendingId("");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inquiry?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      await api.delete(`/inquiries/${id}`);

      setInquiries((prev) => prev.filter((item) => item._id !== id));

      setMessage("Inquiry deleted successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete inquiry.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="admin-inquiries-page">
      <div className="admin-inquiries-header">
        <div>
          <span className="inquiries-eyebrow">CUSTOMER SUPPORT</span>

          <h1>Customer Inquiries</h1>

          <p>Manage customer messages and respond to their questions.</p>
        </div>

        <button
          className="inquiries-refresh-button"
          onClick={fetchInquiries}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {message && <p className="inquiries-success-message">{message}</p>}

      {error && <p className="inquiries-error-message">{error}</p>}

      {loading ? (
        <p>Loading inquiries...</p>
      ) : inquiries.length === 0 ? (
        <div className="inquiries-empty-message">
          <h3>No Customer Inquiries</h3>
          <p>New customer messages will appear here.</p>
        </div>
      ) : (
        <div className="admin-inquiries-list">
          {inquiries.map((item) => (
            <article className="admin-inquiry-card" key={item._id}>
              <div className="admin-inquiry-top">
                <div>
                  <h2>{item.name}</h2>
                  <p>{item.email}</p>
                </div>

                <span
                  className={`inquiry-status ${
                    item.status === "Replied"
                      ? "inquiry-replied"
                      : "inquiry-pending"
                  }`}
                >
                  {item.status || "Pending"}
                </span>
              </div>

              <div className="admin-inquiry-details">
                <p>
                  <strong>Subject:</strong> {item.subject}
                </p>

                <strong>Customer Message</strong>

                <div className="admin-inquiry-message">{item.message}</div>

                <p className="admin-inquiry-date">
                  Submitted:{" "}
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : "N/A"}
                </p>
              </div>

              {item.adminReply && (
                <div className="admin-existing-reply">
                  <strong>Previous Admin Reply</strong>
                  <p>{item.adminReply}</p>

                  {item.repliedAt && (
                    <small>{new Date(item.repliedAt).toLocaleString()}</small>
                  )}
                </div>
              )}

              <div className="admin-inquiry-reply-section">
                <label htmlFor={`reply-${item._id}`}>
                  {item.adminReply ? "Update Reply" : "Write Your Reply"}
                </label>

                <textarea
                  id={`reply-${item._id}`}
                  value={replies[item._id] ?? ""}
                  onChange={(e) => handleReplyChange(item._id, e.target.value)}
                  placeholder="Write your response to the customer..."
                  rows="4"
                  maxLength={2000}
                />

                <div className="admin-inquiry-actions">
                  <button
                    className="inquiry-reply-button"
                    onClick={() => handleReply(item._id)}
                    disabled={sendingId === item._id}
                  >
                    {sendingId === item._id
                      ? "Sending..."
                      : item.adminReply
                        ? "Update Reply"
                        : "Send Reply"}
                  </button>

                  <button
                    className="inquiry-delete-button"
                    onClick={() => handleDelete(item._id)}
                    disabled={deletingId === item._id}
                  >
                    {deletingId === item._id ? "Deleting..." : "Delete Inquiry"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Inquiries;
