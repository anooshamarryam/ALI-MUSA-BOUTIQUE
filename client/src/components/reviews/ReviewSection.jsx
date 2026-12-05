
import { useState } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";

function ReviewSection() {
  const [reviews, setReviews] = useState([]);

  function addReview(newReview) {
    setReviews([...reviews, newReview]);
  }

  return (
    <div>
      <ReviewForm onAddReview={addReview} />

      <ReviewList reviews={reviews} />
    </div>
  );
}

export default ReviewSection;
