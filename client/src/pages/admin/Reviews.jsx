import { useEffect, useState } from "react";
import { SERVER_URL } from "../../services/api";

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch customer reviews
  const loadReviews = async () => {
    try {
      setError("");

      const response = await fetch(`${SERVER_URL}/api/reviews`);

      if (!response.ok) {
        throw new Error("Unable to fetch reviews");
      }

      const data = await response.json();
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("Error fetching reviews:", err);
      setError("Unable to load customer reviews. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  // Delete review
  async function deleteReview(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${SERVER_URL}/api/reviews/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete review");
      }

      setReviews((oldReviews) =>
        oldReviews.filter((review) => review._id !== id),
      );
    } catch (err) {
      console.log("Error deleting review:", err);
      alert(err.message || "Backend connection failed!");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="admin-reviews-page">
      <header className="admin-reviews-header">
        <div>
          <span className="admin-reviews-eyebrow">
            ALI MUSA BOUTIQUE / ADMINISTRATION
          </span>

          <h1>Customer Reviews</h1>

          <p>
            Manage customer feedback and maintain your boutique's reputation.
          </p>
        </div>

        <div className="admin-reviews-total">
          <span>Total Reviews</span>
          <strong>{reviews.length}</strong>
        </div>
      </header>

      <section className="admin-reviews-content">
        <div className="admin-reviews-section-heading">
          <div>
            <span className="admin-reviews-eyebrow">CUSTOMER FEEDBACK</span>
            <h2>All Reviews</h2>
          </div>

          <span className="admin-reviews-count">
            {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
          </span>
        </div>

        {loading ? (
          <div className="admin-reviews-message">
            Loading customer reviews...
          </div>
        ) : error ? (
          <div className="admin-reviews-error">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                loadReviews();
              }}
            >
              Try Again
            </button>
          </div>
        ) : reviews.length === 0 ? (
          <div className="admin-reviews-empty">
            <div className="admin-reviews-empty-icon">☆</div>
            <h3>No Reviews Yet</h3>
            <p>Customer reviews will appear here when they are submitted.</p>
          </div>
        ) : (
          <div className="admin-reviews-list">
            {reviews.map((review) => {
              const rating = Math.min(
                5,
                Math.max(0, Number(review.rating) || 0),
              );

              return (
                <article className="admin-review-card" key={review._id}>
                  <div className="admin-review-top">
                    <div className="admin-review-customer">
                      <div className="admin-review-avatar">
                        {(review.name || "C").charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h3>{review.name || "Customer"}</h3>
                        <span>Verified Customer Feedback</span>
                      </div>
                    </div>

                    <div className="admin-review-rating">
                      <span className="admin-review-stars">
                        {"★".repeat(rating)}
                        <span className="admin-review-empty-stars">
                          {"★".repeat(5 - rating)}
                        </span>
                      </span>

                      <span>{rating}/5</span>
                    </div>
                  </div>

                  <div className="admin-review-comment">
                    <span>REVIEW</span>
                    <p>{review.comment || "No comment provided."}</p>
                  </div>

                  <div className="admin-review-footer">
                    <span>Customer Review</span>

                    <button
                      type="button"
                      className="admin-review-delete"
                      onClick={() => deleteReview(review._id)}
                      disabled={deletingId === review._id}
                    >
                      {deletingId === review._id
                        ? "Deleting..."
                        : "Delete Review"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminReviews;
