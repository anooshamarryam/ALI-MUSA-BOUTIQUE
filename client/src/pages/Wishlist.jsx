import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getWishlist, removeFromWishlist } from "../services/shoppingService";
import { SERVER_URL } from "../services/api";

const getImageUrl = (image) => {
  if (!image) return "https://placehold.co/500x600?text=Product";

  if (image.startsWith("http")) return image;

  return `${SERVER_URL}/${image.replace(/^\/+/, "")}`;
};

export default function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const loadWishlist = async () => {
    try {
      setError("");

      const data = await getWishlist();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (err) {
      setError("Unable to load your wishlist. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      setRemovingId(id);
      await removeFromWishlist(id);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product._id !== id),
      );
    } catch (err) {
      setError("Unable to remove this product. Please try again.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <main className="wishlist-page">
      <header className="wishlist-header">
        <span className="wishlist-eyebrow">ALI MUSA BOUTIQUE</span>
        <h1>My Wishlist</h1>
        <p>Your favourite pieces, saved in one beautiful place.</p>
      </header>

      {!loading && !error && products.length > 0 && (
        <div className="wishlist-summary">
          <span>YOUR SAVED COLLECTION</span>
          <strong>
            {products.length} {products.length === 1 ? "Item" : "Items"}
          </strong>
        </div>
      )}

      {loading ? (
        <div className="wishlist-message">Loading your wishlist...</div>
      ) : error ? (
        <div className="wishlist-error">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              loadWishlist();
            }}
          >
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <section className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>

          <span className="wishlist-eyebrow">YOUR PERSONAL COLLECTION</span>
          <h2>Your Wishlist is Empty</h2>

          <p>
            You haven't saved any favourites yet. Explore our collection and
            save the pieces you love.
          </p>

          <Link to="/products" className="wishlist-shop-button">
            Explore Collection
          </Link>
        </section>
      ) : (
        <section className="wishlist-grid">
          {products.map((product) => (
            <article className="wishlist-card" key={product._id}>
              <Link
                to={`/products/${product._id}`}
                className="wishlist-image-link"
              >
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name || "Boutique product"}
                  className="wishlist-product-image"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src =
                      "https://placehold.co/500x600?text=Image+Unavailable";
                  }}
                />
              </Link>

              <div className="wishlist-card-content">
                <span className="wishlist-product-label">SAVED FAVOURITE</span>

                <h3>{product.name}</h3>

                <p className="wishlist-product-price">
                  Rs. {Number(product.price || 0).toLocaleString("en-PK")}
                </p>

                <div className="wishlist-card-actions">
                  <Link
                    to={`/products/${product._id}`}
                    className="wishlist-view-button"
                  >
                    View Details
                  </Link>

                  <button
                    type="button"
                    className="wishlist-remove-button"
                    onClick={() => handleRemove(product._id)}
                    disabled={removingId === product._id}
                  >
                    {removingId === product._id ? "Removing..." : "Remove"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
