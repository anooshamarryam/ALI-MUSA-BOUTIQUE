import { useEffect, useState } from "react";
import { getCategories } from "../services/categoryService";
import CategoryCard from "../components/CategoryCard";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await getCategories();
        setCategories(response.data);
      } catch (err) {
        setError("Could not load categories.");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  if (loading) return <p>Loading categories...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="categories-page">
      <h1>Our Categories</h1>

      <div className="categories-list">
        {categories.length > 0 ? (
          categories.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))
        ) : (
          <p>No categories available yet.</p>
        )}
      </div>
    </div>
  );
}