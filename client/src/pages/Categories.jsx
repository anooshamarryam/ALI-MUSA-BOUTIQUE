import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/categoryService";
import CategoryCard from "../components/CategoryCard";
import "./Categories.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        setLoading(true);
        setError("");

        const response = await getCategories();

        setCategories(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError("Could not load categories. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  return (
    <main className="boutique-categories-page">
      <section className="categories-hero">
        <span className="categories-eyebrow">ALI MUSA BOUTIQUE</span>

        <h1>Explore Our Categories</h1>

        <p>
          Discover thoughtfully selected collections and find the perfect style
          for every occasion.
        </p>

        <div className="categories-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Categories</span>
        </div>
      </section>

      <section className="categories-content">
        <div className="categories-heading">
          <div>
            <span className="categories-eyebrow">FIND YOUR STYLE</span>

            <h2>Our Collections</h2>

            <p>Explore our range of fashion collections.</p>
          </div>

          {!loading && !error && (
            <span className="categories-total">
              {categories.length} Categories
            </span>
          )}
        </div>

        {loading && <p className="categories-message">Loading categories...</p>}

        {error && (
          <p className="categories-message categories-error">{error}</p>
        )}

        {!loading && !error && categories.length > 0 && (
          <div className="categories-grid">
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        )}

        {!loading && !error && categories.length === 0 && (
          <div className="categories-empty">
            <h3>Collections Coming Soon</h3>
            <p>Our categories are being prepared. Please visit again soon.</p>

            <Link to="/products">Explore Products</Link>
          </div>
        )}
      </section>

      <section className="categories-bottom">
        <span className="categories-eyebrow">ALI MUSA BOUTIQUE</span>

        <h2>Style Is a Way to Express Yourself</h2>

        <p>Find the collection that reflects your personality.</p>

        <Link to="/products">Discover Products</Link>
      </section>
    </main>
  );
}
