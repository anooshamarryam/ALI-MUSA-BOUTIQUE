import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError("Could not load product details.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-details">
      <img
        src={
          product.image ||
          "https://placehold.co/400x400?text=Product"
        }
        alt={product.name}
      />

      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <h2>Rs. {product.price}</h2>
      <p>Stock: {product.stock}</p>
      <p>
        Category: {product.category?.name || "Uncategorized"}
      </p>
    </div>
  );
}