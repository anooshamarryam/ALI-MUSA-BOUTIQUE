
import { useState } from "react";
import StarRating from "./StarRating";

function ReviewForm({ onAddReview }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (rating === 0) {
      setMessage("Please select a star rating!");
      return;
    }

    // Send the new review to ReviewSection
    onAddReview({
      name: name,
      rating: rating,
      comment: comment
    });

    setMessage("Thank you! Your review has been submitted.");

    // Clear the form
    setName("");
    setComment("");
    setRating(0);
  }

  return (
    <div>
      <h2>Write a Review</h2>

      <form onSubmit={handleSubmit}>
        <label>Your Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br />
        <br />

        <label>Your Rating:</label>
        <StarRating
          rating={rating}
          setRating={setRating}
        />

        <br />

        <label>Your Review:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">Submit Review</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default ReviewForm;
