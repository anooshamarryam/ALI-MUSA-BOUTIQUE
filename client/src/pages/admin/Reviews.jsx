
import { useState, useEffect } from "react";

function AdminReviews() {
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

  // Delete review
  async function deleteReview(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reviews/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Could not delete review");
        return;
      }

      setReviews((oldReviews) =>
        oldReviews.filter((review) => review._id !== id)
      );

      alert("Review deleted successfully!");

    } catch (error) {
      console.log("Error deleting review:", error);
      alert("Backend connection failed!");
    }
  }

  return (
    <div>
      <h2>Admin - Customer Reviews</h2>

      {loading ? (
        <p>Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p>No reviews available.</p>
      ) : (
        reviews.map((review) => (
          <div key={review._id}>
            <h3>{review.name}</h3>

            <p>
              Rating: {"★".repeat(review.rating)}
            </p>

            <p>{review.comment}</p>

            <button onClick={() => deleteReview(review._id)}>
              Delete Review
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default AdminReviews;
