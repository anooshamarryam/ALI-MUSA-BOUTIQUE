import { useState } from "react";
import StarRating from "./StarRating";

function ReviewForm({ onAddReview }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");

    if (rating === 0) {
      setMessage("Please select a star rating!");
      return;
    }

    if (!name.trim() || !comment.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    setSubmitting(true);

    try {
      const success = await onAddReview({
        name: name.trim(),
        rating,
        comment: comment.trim(),
      });

      if (success) {
        setMessage("Thank you! Your review has been submitted.");
        setName("");
        setComment("");
        setRating(0);
      } else {
        setMessage("Your review could not be submitted. Please try again.");
      }
    } catch (error) {
      console.error("Review submission error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isError =
    message.includes("Please") ||
    message.includes("could not") ||
    message.includes("wrong");

  return (
    <section className="customer-review-form">
      <div className="review-form-heading">
        <span className="review-form-eyebrow">YOUR EXPERIENCE MATTERS</span>

        <h2>Share Your Experience</h2>

        <p>
          We would love to hear about your experience with Ali Musa Boutique.
          Your feedback helps us serve you better.
        </p>
      </div>

      <form className="review-form" onSubmit={handleSubmit}>
        <div className="review-form-field">
          <label htmlFor="review-name">Your Name</label>

          <input
            id="review-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={60}
          />
        </div>

        <div className="review-form-field">
          <label>Your Rating</label>

          <div className="review-star-wrapper">
            <StarRating rating={rating} setRating={setRating} />
          </div>

          <small className="review-form-hint">
            Select the stars to rate your experience.
          </small>
        </div>

        <div className="review-form-field">
          <label htmlFor="review-comment">Your Review</label>

          <textarea
            id="review-comment"
            placeholder="Tell us what you loved about your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="5"
            required
            maxLength={1000}
          />
        </div>

        <button
          type="submit"
          className="review-submit-button"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Your Review"}
        </button>

        {message && (
          <p
            className={`review-form-message ${
              isError ? "review-message-error" : "review-message-success"
            }`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default ReviewForm;
