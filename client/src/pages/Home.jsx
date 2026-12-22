import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getFeaturedProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";

import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          getFeaturedProducts(),
          getCategories(),
        ]);

        setProducts(
          Array.isArray(productResponse.data) ? productResponse.data : [],
        );

        setCategories(
          Array.isArray(categoryResponse.data) ? categoryResponse.data : [],
        );
      } catch (error) {
        console.error("Could not load homepage data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>

        <div className="hero-content">
          <span className="hero-label">THE ART OF ELEGANCE</span>

          <h1>
            Elegance That
            <span> Speaks For You.</span>
          </h1>

          <p>
            Discover timeless fashion, exquisite designs and carefully selected
            collections made to celebrate your unique style.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="hero-primary-btn">
              EXPLORE COLLECTION
            </Link>

            <Link to="/categories" className="hero-secondary-btn">
              VIEW CATEGORIES
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span></span>
            TIMELESS STYLE · EFFORTLESS BEAUTY
          </div>
        </div>

        <div className="hero-side-text">ALI MUSA BOUTIQUE</div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="home-intro">
        <span className="home-section-label">WELCOME TO OUR WORLD</span>

        <h2>
          Where Fashion Meets
          <span> Sophistication</span>
        </h2>

        <p>
          At ALI MUSA BOUTIQUE, every design tells a story. Explore beautiful
          styles, elegant details and fashion that makes every moment special.
        </p>

        <div className="intro-divider">
          <span></span>
          <span className="intro-diamond">◆</span>
          <span></span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="home-categories">
        <div className="home-section-heading">
          <div>
            <span className="home-section-label">FIND YOUR STYLE</span>

            <h2>Shop By Category</h2>

            <p>Explore collections for every occasion.</p>
          </div>

          <Link to="/categories" className="home-text-link">
            VIEW ALL CATEGORIES →
          </Link>
        </div>

        {loading ? (
          <p className="home-loading">Loading categories...</p>
        ) : categories.length > 0 ? (
          <div className="home-category-grid">
            {categories.map((category) => (
              <div className="home-category-item" key={category._id}>
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        ) : (
          <div className="home-empty">Categories will be available soon.</div>
        )}
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-featured">
        <div className="home-section-heading">
          <div>
            <span className="home-section-label">HANDPICKED FOR YOU</span>

            <h2>Featured Collection</h2>

            <p>Discover some of our most-loved designs.</p>
          </div>

          <Link to="/products" className="home-text-link">
            SHOP ALL PRODUCTS →
          </Link>
        </div>

        {loading ? (
          <p className="home-loading">Loading featured products...</p>
        ) : products.length > 0 ? (
          <div className="home-featured-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <h3>New Arrivals Coming Soon</h3>
            <p>Our featured collection will be updated shortly.</p>
            <Link to="/products" className="home-primary-link">
              EXPLORE ALL PRODUCTS
            </Link>
          </div>
        )}

        <div className="home-all-products">
          <Link to="/products" className="home-outline-btn">
            DISCOVER THE FULL COLLECTION
          </Link>
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="home-brand-promise">
        <div className="promise-content">
          <span className="home-section-label">THE ALI MUSA EXPERIENCE</span>

          <h2>
            Beauty in Every
            <span> Detail.</span>
          </h2>

          <p>
            Your style deserves attention. Discover designs selected with care
            and elegance for your special moments.
          </p>

          <Link to="/products" className="promise-button">
            EXPLORE OUR COLLECTION
          </Link>
        </div>
      </section>

      {/* BOTTOM BENEFITS */}
      <section className="home-benefits">
        <div className="benefit-item">
          <span className="benefit-icon">✧</span>
          <h3>Elegant Designs</h3>
          <p>Styles selected with attention to detail.</p>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">◇</span>
          <h3>Beautiful Collections</h3>
          <p>Fashion for your memorable occasions.</p>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">♡</span>
          <h3>Made For Your Style</h3>
          <p>Find pieces that express your personality.</p>
        </div>
      </section>
    </main>
  );
}
