import { Link } from "react-router-dom";
import { SERVER_URL } from "../services/api";

export default function CategoryCard({ category }) {
  const imageUrl = category.image
    ? category.image.startsWith("http")
      ? category.image
      : `${SERVER_URL}/${category.image.replace(/^\/+/, "")}`
    : "https://placehold.co/600x400?text=No+Image";

  return (
    <Link
      to={`/categories/${category._id}`}
      className="category-card"
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="category-card-image">
        <img
          src={imageUrl}
          alt={category.name || "Category"}
          onError={(e) => {
            console.log("Category image not found:", imageUrl);

            e.currentTarget.onerror = null;

            e.currentTarget.src =
              "https://placehold.co/600x400?text=Image+Not+Available";
          }}
        />
      </div>

      <div className="category-card-content">
        <h3>{category.name}</h3>

        <p>{category.description}</p>
      </div>
    </Link>
  );
}
