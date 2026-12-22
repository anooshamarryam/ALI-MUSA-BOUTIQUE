function StarRating({ rating, setRating }) {
  return (
    <div
      className="boutique-star-rating"
      role="radiogroup"
      aria-label="Select your rating"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`boutique-rating-star ${star <= rating ? "active" : ""}`}
          onClick={() => setRating(star)}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          aria-pressed={rating === star}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default StarRating;
