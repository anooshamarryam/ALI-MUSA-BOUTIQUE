import { useEffect, useState } from "react";
import api from "../services/api";

const initialSizes = [
  { size: "XS", stock: 0 },
  { size: "S", stock: 0 },
  { size: "M", stock: 0 },
  { size: "L", stock: 0 },
  { size: "XL", stock: 0 },
  { size: "XXL", stock: 0 },
];

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
    images: [],
    sizes: initialSizes,
    isFeatured: false,
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [productRes, categoryRes] = await Promise.all([
        api.get("/products"),
        api.get("/categories"),
      ]);

      setProducts(productRes.data);
      setCategories(categoryRes.data);
    } catch (err) {
      setError("Unable to load products or categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleStockChange = (index, value) => {
    const updatedSizes = [...form.sizes];

    updatedSizes[index].stock = Math.max(0, Number(value));

    setForm((prev) => ({
      ...prev,
      sizes: updatedSizes,
    }));
  };

  const resetForm = () => {
    setEditingId(null);

    setForm({
      name: "",
      description: "",
      price: "",
      category: "",
      image: null,
      images: [],
      sizes: initialSizes.map((item) => ({ ...item })),
      isFeatured: false,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setMessage("");

      if (!form.category) {
        setError("Please select a category.");
        return;
      }

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("sizes", JSON.stringify(form.sizes));
      formData.append("isFeatured", String(form.isFeatured));

      if (form.image) {
        formData.append("image", form.image);
      }

      form.images.forEach((file) => {
        formData.append("images", file);
      });

      if (editingId) {
        await api.put(`/products/${editingId}`, formData);
        setMessage("Product updated successfully!");
      } else {
        if (!form.image) {
          setError("Please select a main product image.");
          return;
        }

        await api.post("/products", formData);
        setMessage("Product added successfully!");
      }

      resetForm();
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save product.");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category?._id || product.category || "",
      image: null,
      images: [],
      sizes: initialSizes.map((item) => {
        const existing = product.sizes?.find((s) => s.size === item.size);

        return {
          size: item.size,
          stock: existing ? existing.stock : 0,
        };
      }),
      isFeatured: Boolean(product.isFeatured),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setMessage("Product deleted successfully!");
      await loadData();
    } catch (err) {
      setError("Unable to delete product.");
    }
  };

  if (loading) {
    return <div className="manage-products-page">Loading products...</div>;
  }

  return (
    <main className="manage-products-page">
      <header className="manage-products-header">
        <span>ALI MUSA BOUTIQUE</span>
        <h1>Manage Products</h1>
        <p>Add products, manage sizes and control inventory.</p>
      </header>

      {message && <p className="product-success">{message}</p>}
      {error && <p className="product-error">{error}</p>}

      <section className="manage-product-form">
        <h2>{editingId ? "Update Product" : "Add New Product"}</h2>

        <form onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <label>Price (Rs.)</label>
          <input
            type="number"
            name="price"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>

          <label>Main Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                image: e.target.files[0] || null,
              }))
            }
            required={!editingId}
          />

          <label>Additional Images (Maximum 5)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                images: Array.from(e.target.files).slice(0, 5),
              }))
            }
          />

          <div className="manage-size-section">
            <h3>Size-wise Stock</h3>

            <div className="manage-size-grid">
              {form.sizes.map((item, index) => (
                <div className="manage-size-field" key={item.size}>
                  <label>{item.size}</label>
                  <input
                    type="number"
                    min="0"
                    value={item.stock}
                    onChange={(e) => handleStockChange(index, e.target.value)}
                  />
                  <small>{item.stock > 0 ? "In Stock" : "Sold Out"}</small>
                </div>
              ))}
            </div>
          </div>

          <label className="featured-checkbox">
            <input
              type="checkbox"
              name="isFeatured"
              checked={form.isFeatured}
              onChange={handleChange}
            />
            Featured Product
          </label>

          <div className="manage-product-actions">
            <button type="submit">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="manage-product-list">
        <h2>Existing Products</h2>

        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          products.map((product) => (
            <article className="manage-product-row" key={product._id}>
              <div>
                <h3>{product.name}</h3>
                <p>Rs. {Number(product.price).toLocaleString("en-PK")}</p>

                <div className="manage-product-sizes">
                  {(product.sizes || []).map((size) => (
                    <span key={size.size}>
                      {size.size}:{" "}
                      {size.stock > 0 ? `${size.stock} available` : "Sold Out"}
                    </span>
                  ))}
                </div>
              </div>

              <div className="manage-product-actions">
                <button type="button" onClick={() => handleEdit(product)}>
                  Edit
                </button>

                <button type="button" onClick={() => handleDelete(product._id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
