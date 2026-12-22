function ReviewList({ reviews = [] }) {
  return (
    <section className="customer-review-list">
      <div className="review-list-grid">
        {reviews.map((review, index) => (
          <article className="customer-review-card" key={review._id || index}>
            <div className="review-card-top">
              <div className="review-customer-avatar">
                {review.name?.charAt(0).toUpperCase() || "C"}
              </div>

              <div className="review-customer-info">
                <h3>{review.name}</h3>
                <span>Valued Customer</span>
              </div>

              <span className="review-quote-mark">“</span>
            </div>

            <div
              className="review-card-stars"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {"★".repeat(Math.min(5, Math.max(0, Number(review.rating) || 0)))}
              <span className="review-empty-stars">
                {"★".repeat(
                  5 - Math.min(5, Math.max(0, Number(review.rating) || 0)),
                )}
              </span>
            </div>

            <p className="review-card-comment">{review.comment}</p>

            <div className="review-card-footer">
              <span>ALI MUSA BOUTIQUE</span>
              <span className="review-card-decoration">✦</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ReviewList;
