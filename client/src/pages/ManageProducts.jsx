import { useEffect, useState } from "react";
import api from "../services/api";
import "./ManageProducts.css";

function ManageProducts() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (err) {
      setError("Unable to load products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setStock("");
    setImage(null);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("stock", stock || 0);

      if (image) {
        formData.append("image", image);
      }

      if (editingId) {
        await api.put(`/products/${editingId}`, formData);
        setMessage("Product updated successfully!");
      } else {
        await api.post("/products", formData);
        setMessage("Product added successfully!");
      }

      resetForm();
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setCategory(product.category);
    setStock(product.stock);
    setImage(null);

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      setMessage("");
      setError("");

      await api.delete(`/products/${id}`);

      setMessage("Product deleted successfully!");
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Product deletion failed.");
    }
  };

  return (
    <div className="manage-products-page">
      <header className="products-header">
        <div>
          <h1>ALI MUSA BOUTIQUE</h1>
          <p>Admin Panel / Product Management</p>
        </div>
      </header>

      <section className="product-form-section">
        <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

        {message && <p className="product-success-message">{message}</p>}

        {error && <p className="product-error-message">{error}</p>}

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="product-field">
            <label>Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="product-field">
            <label>Category</label>
            <input
              type="text"
              placeholder="Bridal, Casual, Party Wear"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

          <div className="product-field">
            <label>Price (Rs.)</label>
            <input
              type="number"
              min="0"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="product-field">
            <label>Stock Quantity</label>
            <input
              type="number"
              min="0"
              placeholder="Enter stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          <div className="product-field full-width">
            <label>Description</label>
            <textarea
              placeholder="Write product description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="product-field full-width">
            <label>Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0] || null)}
            />
          </div>

          <div className="product-form-actions">
            <button
              type="submit"
              className="product-submit-btn"
              disabled={loading}
            >
              {loading
                ? "Please Wait..."
                : editingId
                  ? "Update Product"
                  : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="product-cancel-btn"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="all-products-section">
        <h2>All Products ({products.length})</h2>

        {products.length === 0 ? (
          <div className="no-products">No products available.</div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product._id}>
                {product.image && (
                  <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                  />
                )}

                <div className="product-card-content">
                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <p className="product-price">Rs. {product.price}</p>

                  <p>Category: {product.category}</p>
                  <p>Stock: {product.stock}</p>

                  <div className="product-card-actions">
                    <button
                      className="product-edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="product-delete-btn"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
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

export default ManageProducts;
