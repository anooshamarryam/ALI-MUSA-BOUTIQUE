import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={
          product.image ||
          "https://placehold.co/300x300?text=Product"
        }
        alt={product.name}
      />

      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <h4>Rs. {product.price}</h4>
      <p>Stock: {product.stock}</p>

      <Link to={`/products/${product._id}`}>
        View Details
      </Link>
    </div>
  );
}