import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api, { SERVER_URL } from "../services/api";
import { addToCart } from "../services/shoppingService";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.error("Product loading error:", err);
        setError(err.response?.data?.message || "Unable to load product.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // Restore size and quantity after login
  useEffect(() => {
    const savedSelection = location.state?.restoreCartSelection;

    if (product && savedSelection) {
      setSelectedSize(savedSelection.selectedSize || "");
      setQuantity(savedSelection.quantity || 1);

      navigate(location.pathname + location.search, {
        replace: true,
        state: null,
      });
    }
  }, [product, location.state, location.pathname, location.search, navigate]);

  const availableSizes = product?.sizes || [];

  const selectedSizeData = availableSizes.find(
    (item) => item.size === selectedSize,
  );

  const handleAddToCart = async () => {
    setError("");
    setMessage("");

    if (!selectedSize) {
      setError("Please select a size first.");
      return;
    }

    if (!selectedSizeData || quantity > selectedSizeData.stock) {
      setError("Selected quantity is not available.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: {
          from: location.pathname + location.search,
          restoreCartSelection: {
            selectedSize,
            quantity,
          },
        },
      });
      return;
    }

    try {
      for (let i = 0; i < quantity; i++) {
        await addToCart(product._id, selectedSize);
      }

      setMessage("Product added to cart successfully!");
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");

        navigate("/login", {
          state: {
            from: location.pathname + location.search,
            restoreCartSelection: {
              selectedSize,
              quantity,
            },
          },
        });
        return;
      }

      setError(err.response?.data?.message || "Unable to add product to cart.");
    }
  };

  if (loading) return <p>Loading product...</p>;

  if (!product) return <p>{error || "Product not found."}</p>;

  const image = product.image?.startsWith("http")
    ? product.image
    : `${SERVER_URL}/${(product.image || "").replace(/^\/+/, "")}`;

  return (
    <main className="product-details-page">
      <div className="product-details-image">
        <img src={image} alt={product.name} />
      </div>

      <div className="product-details-info">
        <span>ALI MUSA BOUTIQUE</span>

        <h1>{product.name}</h1>

        <h2>Rs. {Number(product.price).toLocaleString("en-PK")}</h2>

        <p>{product.description}</p>

        <h3>Select Size</h3>

        <div className="detail-size-options">
          {availableSizes.map((item) => (
            <button
              key={item.size}
              type="button"
              disabled={item.stock <= 0}
              className={selectedSize === item.size ? "selected" : ""}
              onClick={() => {
                setSelectedSize(item.size);
                setQuantity(1);
              }}
            >
              {item.size}
              {item.stock <= 0 && <small>Sold Out</small>}
            </button>
          ))}
        </div>

        {selectedSizeData?.stock > 0 && (
          <p>
            {selectedSizeData.stock} available in size {selectedSize}
          </p>
        )}

        <label>Quantity</label>

        <div className="detail-quantity">
          <button
            type="button"
            disabled={!selectedSize || quantity <= 1}
            onClick={() => setQuantity((q) => q - 1)}
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            disabled={!selectedSizeData || quantity >= selectedSizeData.stock}
            onClick={() => setQuantity((q) => q + 1)}
          >
            +
          </button>
        </div>

        {error && <p className="product-error">{error}</p>}
        {message && <p className="product-success">{message}</p>}

        <button
          type="button"
          className="detail-add-cart"
          disabled={!selectedSizeData || selectedSizeData.stock <= 0}
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </main>
  );
}
