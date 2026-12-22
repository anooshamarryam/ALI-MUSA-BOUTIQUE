import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";
import ProductCard from "../components/ProductCard";

import "./Products.css";

export default function CategoryProducts() {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(null);

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError("");
        setCategory(null);
        setProducts([]);

        const [productsResponse, categoriesResponse] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        const allProducts = Array.isArray(productsResponse.data)
          ? productsResponse.data
          : [];

        const allCategories = Array.isArray(categoriesResponse.data)
          ? categoriesResponse.data
          : [];

        const selectedCategory = allCategories.find(
          (item) => String(item._id) === String(id),
        );

        if (!selectedCategory) {
          setError("Category not found.");
          return;
        }

        setCategory(selectedCategory);

        const categoryProducts = allProducts.filter((product) => {
          const productCategoryId = product.category?._id || product.category;

          return String(productCategoryId) === String(id);
        });

        setProducts(categoryProducts);
      } catch (err) {
        console.error("Category products error:", err);

        setError("Unable to load category products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [id]);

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
      {/* Category Header */}
      <header className="shop-header">
        <p className="shop-eyebrow">ALI MUSA BOUTIQUE</p>

        <h1>{category ? category.name : "Our Collection"}</h1>

        <p>
          {category?.description ||
            "Explore our carefully selected fashion collection."}
        </p>

        <Link to="/categories">← Back to Categories</Link>
      </header>

      {/* Collection Banner */}
      <section className="shop-banner">
        <h2>{category?.name || "Our Collection"}</h2>

        <p>Timeless elegance, designed for every occasion.</p>
      </section>

      {/* Products Section */}
      <section className="shop-products-section">
        <div className="shop-section-heading">
          <div>
            <p className="shop-eyebrow">THE COLLECTION</p>

            <h2>{category?.name || "Category"} Products</h2>
          </div>

          {!loading && !error && (
            <span className="products-count">
              {filteredProducts.length} Products
            </span>
          )}
        </div>

        {/* Search and Sorting */}
        <div className="products-toolbar">
          <div className="products-search">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search category products"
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

        {/* Loading */}
        {loading && <p className="shop-status">Loading products...</p>}

        {/* Error */}
        {!loading && error && <p className="shop-error">{error}</p>}

        {/* Empty Products */}
        {!loading && !error && filteredProducts.length === 0 && (
          <p className="shop-empty">
            {search
              ? "No products match your search."
              : "No products available in this category yet."}
          </p>
        )}

        {/* Product Cards */}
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
