
function Reviews() {
  const reviews = [
    {
      name: "Ali",
      rating: 5,
      comment: "Excellent product quality!"
    },
    {
      name: "Ahmed",
      rating: 4,
      comment: "Good service and delivery."
    },
    {
      name: "Sara",
      rating: 5,
      comment: "Beautiful collection!"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Customer Reviews</h1>

      {reviews.map((review, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{review.name}</h3>

          <p>
            Rating: {"★".repeat(review.rating)}
          </p>

          <p>{review.comment}</p>

          <button
            onClick={() =>
              alert("Review selected for deletion!")
            }
          >
            Delete Review
          </button>
        </div>
      ))}
    </div>
  );
}

export default Reviews;
