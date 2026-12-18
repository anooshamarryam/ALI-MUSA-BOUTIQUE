import { useEffect, useState } from "react";
import {
  getFeaturedProducts,
} from "../services/productService";
import { getCategories } from "../services/categoryService";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const productResponse = await getFeaturedProducts();
        const categoryResponse = await getCategories();

        setProducts(productResponse.data);
        setCategories(categoryResponse.data);
      } catch (error) {
        console.log("Could not load homepage data:", error);
      }
    }

    loadHomeData();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to ALI MUSA BOUTIQUE</h1>
        <p>Discover your style with our latest fashion collections.</p>
      </section>

      <section>
        <h2>Our Categories</h2>
        <div className="categories-list">
          {categories.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      </section>

      <section>
        <h2>Featured Products</h2>
        <div className="products-list">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}