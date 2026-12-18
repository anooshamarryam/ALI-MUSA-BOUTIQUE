import { useEffect, useState } from "react";
import api from "../services/api";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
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
              <div className="shop-product-card" key={product._id}>
                {product.image ? (
                  <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                  />
                ) : (
                  <div className="shop-no-image">No Image Available</div>
                )}

                <div className="shop-product-info">
                  <span className="shop-category">{product.category}</span>

                  <h3>{product.name}</h3>

                  <p className="shop-description">{product.description}</p>

                  <div className="shop-product-bottom">
                    <strong>Rs. {product.price}</strong>
                    <span>Stock: {product.stock}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Products;
