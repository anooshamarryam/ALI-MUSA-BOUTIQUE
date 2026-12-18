import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (err) {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="customer-products-page">
      <header className="shop-header">
        <h1>ALI MUSA BOUTIQUE</h1>
        <p>Discover Your Perfect Style</p>
      </header>

      <section className="shop-banner">
        <h2>Our Collection</h2>
        <p>Explore our beautiful fashion collection.</p>
      </section>

      <section className="shop-products-section">
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p className="shop-error">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="shop-empty">No products available right now.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="shop-products-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Products;
