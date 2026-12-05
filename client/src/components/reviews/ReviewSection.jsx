
import { useState, useEffect } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";

function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get reviews from MongoDB
  useEffect(() => {
    fetch("http://localhost:5000/api/reviews")
      .then((response) => response.json())
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching reviews:", error);
        setLoading(false);
      });
  }, []);

  // Add review to MongoDB
  async function addReview(newReview) {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newReview)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Could not submit review");
        return;
      }

      setReviews((oldReviews) => [
        data.review,
        ...oldReviews
      ]);

    } catch (error) {
      console.log("Error adding review:", error);
      alert("Backend connection failed!");
    }
  }

  return (
    <div>
      <ReviewForm onAddReview={addReview} />

     

      {loading ? (
        <p>Loading reviews...</p>
      ) : (
        <ReviewList reviews={reviews} />
      )}
    </div>
  );
}

export default ReviewSection;
