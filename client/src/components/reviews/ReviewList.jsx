
function ReviewList({ reviews }) {
  return (
    <div>
      <h2>Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews available yet.</p>
      ) : (
        reviews.map((review, index) => (
          <div key={index}>
            <h3>{review.name}</h3>

            <p>
              Rating: {"★".repeat(review.rating)}
            </p>

            <p>{review.comment}</p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ReviewList;
