import { useEffect, useState } from "react";
import api from "../services/api";

const SERVER_URL = "http://localhost:5000";

function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getImageUrl = (path) => {
    if (!path) return "";

    return path.startsWith("http")
      ? path
      : `${SERVER_URL}/${path.replace(/^\/+/, "")}`;
  };

  // Create and clean up image preview URL
  useEffect(() => {
    if (!image) {
      setPreviewUrl(getImageUrl(currentImage));
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [image, currentImage]);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      setFetching(true);

      const response = await api.get("/categories");
      const data = response.data;

      setCategories(
        Array.isArray(data)
          ? data
          : Array.isArray(data?.categories)
            ? data.categories
            : [],
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load categories.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Reset form
  const resetForm = () => {
    setName("");
    setDescription("");
    setImage(null);
    setCurrentImage("");
    setEditingId(null);
    setMessage("");
    setError("");

    const fileInput = document.getElementById("category-image");
    if (fileInput) fileInput.value = "";
  };

  // Add or update category
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter category name.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("description", description.trim());

      if (image) {
        formData.append("image", image);
      }

      if (editingId) {
        await api.put(`/categories/${editingId}`, formData);
        setMessage("Category updated successfully!");
      } else {
        await api.post("/categories", formData);
        setMessage("Category added successfully!");
      }

      resetForm();
      await fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save category.");
    } finally {
      setLoading(false);
    }
  };

  // Edit category
  const handleEdit = (item) => {
    setEditingId(item._id);
    setName(item.name || "");
    setDescription(item.description || "");
    setCurrentImage(item.image || "");
    setImage(null);

    setMessage("");
    setError("");

    const fileInput = document.getElementById("category-image");
    if (fileInput) fileInput.value = "";

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Deactivate category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to deactivate this category?")) {
      return;
    }

    try {
      setMessage("");
      setError("");

      await api.delete(`/categories/${id}`);

      setMessage("Category deactivated successfully!");

      await fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to deactivate category.");
    }
  };

  return (
    <main className="manage-categories-page">
      {/* PAGE HEADER */}
      <header className="manage-categories-header">
        <div>
          <p className="manage-categories-eyebrow">ALI MUSA BOUTIQUE</p>

          <h1>Manage Categories</h1>

          <p>Create and organize your boutique product categories.</p>
        </div>
      </header>

      {/* CATEGORY FORM */}
      <section className="manage-category-form-card">
        <h2>{editingId ? "Edit Category" : "Add New Category"}</h2>

        {message && (
          <p className="category-feedback category-feedback-success">
            {message}
          </p>
        )}

        {error && (
          <p className="category-feedback category-feedback-error">{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="manage-category-field">
            <label>Category Name</label>

            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              required
            />
          </div>

          <div className="manage-category-field">
            <label>Description</label>

            <textarea
              placeholder="Write category description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="manage-category-field">
            <label>Upload Category Image</label>

            <input
              id="category-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                setImage(e.target.files?.[0] || null);
              }}
            />

            <small>JPG, PNG or WEBP. Maximum size: 10 MB.</small>
          </div>

          {/* SMALL IMAGE PREVIEW */}
          {previewUrl && (
            <div className="manage-category-image-preview">
              <p>Image Preview</p>

              <img
                src={previewUrl}
                alt="Category preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          {/* FORM BUTTONS */}
          <div className="manage-category-actions">
            <button type="submit" disabled={loading}>
              {loading
                ? "Please Wait..."
                : editingId
                  ? "Update Category"
                  : "Add Category"}
            </button>

            {editingId && (
              <button
                type="button"
                className="category-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* EXISTING CATEGORIES */}
      <section className="manage-category-list-section">
        <div className="manage-category-list-heading">
          <h2>Existing Categories</h2>

          <span>{categories.length} Categories</span>
        </div>

        {fetching ? (
          <p className="manage-category-empty">Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="manage-category-empty">
            No active categories found. Add your first category above.
          </p>
        ) : (
          <div className="manage-category-list">
            {categories.map((item) => (
              <article className="manage-category-item" key={item._id}>
                {item.image && (
                  <img
                    className="manage-category-thumbnail"
                    src={getImageUrl(item.image)}
                    alt={item.name}
                  />
                )}

                <div className="manage-category-item-info">
                  <h3>{item.name}</h3>

                  <p>{item.description || "No description added."}</p>
                </div>

                <div className="manage-category-item-actions">
                  <button type="button" onClick={() => handleEdit(item)}>
                    Edit
                  </button>

                  <button
                    type="button"
                    className="category-delete-button"
                    onClick={() => handleDelete(item._id)}
                  >
                    Deactivate
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ManageCategories;
