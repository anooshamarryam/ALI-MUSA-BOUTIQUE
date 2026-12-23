import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../services/shoppingService";
import { SERVER_URL } from "../services/api";

function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const navigate = useNavigate();

  const getImageUrl = (image) => {
    if (!image) return "https://placehold.co/400x500";

    return image.startsWith("http")
      ? image
      : `${SERVER_URL}/${image.replace(/^\/+/, "")}`;
  };

  const mainImage = getImageUrl(product.image);

  const hoverImage = product.images?.[0]
    ? getImageUrl(product.images[0])
    : mainImage;

  const hasStock = product.sizes?.some((size) => size.stock > 0);

  useEffect(() => {
    const checkWishlist = async () => {
      try {
        const data = await getWishlist();

        const savedProducts = Array.isArray(data.products) ? data.products : [];

        setIsWishlisted(
          savedProducts.some(
            (item) => String(item._id) === String(product._id),
          ),
        );
      } catch (error) {
        setIsWishlisted(false);
      }
    };

    checkWishlist();
  }, [product._id]);

  const handleChooseSize = () => {
    navigate(`/products/${product._id}`);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (wishlistLoading) return;

    try {
      setWishlistLoading(true);

      if (isWishlisted) {
        await removeFromWishlist(product._id);
        setIsWishlisted(false);
      } else {
        await addToWishlist(product._id);
        setIsWishlisted(true);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login");
      } else {
        alert(
          error.response?.data?.message ||
            "Unable to update wishlist. Please try again.",
        );
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="product-card">
      <Link
        to={`/products/${product._id}`}
        className="product-card-image"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={isHovered ? hoverImage : mainImage}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/400x500";
          }}
        />

        {product.isFeatured && (
          <span className="product-featured-badge">Featured</span>
        )}

        {!hasStock && <span className="product-soldout-badge">Sold Out</span>}
      </Link>

      <div className="product-card-content">
        <h3>
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>

        <p className="product-card-price">
          Rs. {Number(product.price || 0).toLocaleString("en-PK")}
        </p>

        <div className="product-card-sizes">
          {product.sizes?.map((item) => (
            <span
              key={item.size}
              className={
                item.stock > 0
                  ? "product-size-available"
                  : "product-size-soldout"
              }
              title={
                item.stock > 0
                  ? `${item.size} available`
                  : `${item.size} sold out`
              }
            >
              {item.size}
              {item.stock <= 0 && (
                <span className="size-soldout-text"> Sold Out</span>
              )}
            </span>
          ))}
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="product-card-add-button"
            onClick={handleChooseSize}
            disabled={!hasStock}
          >
            {hasStock ? "Choose Size" : "Sold Out"}
          </button>

          <button
            type="button"
            className={`product-card-wishlist ${
              isWishlisted ? "wishlisted" : ""
            }`}
            onClick={handleWishlist}
            disabled={wishlistLoading}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            {isWishlisted ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
