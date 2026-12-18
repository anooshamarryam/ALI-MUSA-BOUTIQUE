export default function CategoryCard({ category }) {
  return (
    <div className="category-card">
      <img
        src={
          category.image ||
          "https://placehold.co/300x200?text=Category"
        }
        alt={category.name}
      />
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </div>
  );
}