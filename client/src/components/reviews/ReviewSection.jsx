import { useState, useEffect } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import { SERVER_URL } from "../../services/api";

function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get reviews from MongoDB
  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch(`${SERVER_URL}/api/reviews`);

        if (!response.ok) {
          throw new Error("Could not load reviews.");
        }

        const data = await response.json();
        setReviews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log("Error fetching reviews:", error);
        setError("Unable to load reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  // Add review to MongoDB
  async function addReview(newReview) {
    try {
      const response = await fetch(`${SERVER_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newReview),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Could not submit review.");
        return false;
      }

      setReviews((oldReviews) => [data.review, ...oldReviews]);

      return true;
    } catch (error) {
      console.log("Error adding review:", error);
      alert("Backend connection failed!");
      return false;
    }
  }

  return (
    <main className="customer-reviews-page">
      <section className="customer-reviews-hero">
        <span className="reviews-hero-eyebrow">ALI MUSA BOUTIQUE</span>

        <h1>Words From Our Customers</h1>

        <p>
          Every experience matters to us. Discover what our customers say and
          share your own boutique experience.
        </p>

        <div className="reviews-hero-decoration">
          ✦ &nbsp; CUSTOMER STORIES &nbsp; ✦
        </div>
      </section>

      <section className="customer-reviews-content">
        <ReviewForm onAddReview={addReview} />

        <div className="customer-reviews-list-section">
          <div className="customer-reviews-section-heading">
            <span>REAL EXPERIENCES</span>
            <h2>Customer Reviews</h2>
            <p>
              Hear directly from people who have experienced Ali Musa Boutique.
            </p>
          </div>

          {loading ? (
            <div className="reviews-loading">Loading customer reviews...</div>
          ) : error ? (
            <div className="reviews-error">{error}</div>
          ) : reviews.length === 0 ? (
            <div className="reviews-empty">
              <span className="reviews-empty-icon">✧</span>
              <h3>Be the First to Share</h3>
              <p>
                No reviews yet. Your experience could be the first one shared
                with our community.
              </p>
            </div>
          ) : (
            <ReviewList reviews={reviews} />
          )}
        </div>
      </section>
    </main>
  );
}

export default ReviewSection;
