import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts();

        setProducts(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    const keyword = search.trim().toLowerCase();

    if (keyword) {
      result = result.filter((product) =>
        `${product.name || ""} ${product.description || ""}`
          .toLowerCase()
          .includes(keyword),
      );
    }

    if (sortOrder === "low-high") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortOrder === "high-low") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [products, search, sortOrder]);

  return (
    <main className="customer-products-page">
      <header className="shop-header">
        <p className="shop-eyebrow">ALI MUSA BOUTIQUE</p>
        <h1>Discover Your Perfect Style</h1>
        <p>Explore our carefully selected fashion collection.</p>
      </header>

      <section className="shop-banner">
        <h2>Our Collection</h2>
        <p>Timeless elegance, designed for every occasion.</p>
      </section>

      <section className="shop-products-section">
        <div className="shop-section-heading">
          <div>
            <p className="shop-eyebrow">THE COLLECTION</p>
            <h2>Explore Products</h2>
          </div>

          <span className="products-count">
            {filteredProducts.length} Products
          </span>
        </div>

        <div className="products-toolbar">
          <div className="products-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
          </div>

          <select
            className="products-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort products by price"
          >
            <option value="default">Sort: Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {loading && <p className="shop-status">Loading products...</p>}

        {error && <p className="shop-error">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="shop-empty">
            {search
              ? "No products match your search."
              : "No products available right now."}
          </p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="shop-products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;
