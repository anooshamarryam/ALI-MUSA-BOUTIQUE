import { SERVER_URL } from "../services/api";

export default function CartItem({
  item,
  onRemove,
  onQuantityChange,
  updating = false,
  removing = false,
}) {
  const product = item.product;

  if (!product) return null;

  const selectedSize = product.sizes?.find(
    (sizeItem) => sizeItem.size === item.size,
  );

  const availableStock = selectedSize?.stock ?? 0;

  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `${SERVER_URL}/${product.image.replace(/^\/+/, "")}`
    : "https://placehold.co/300x400?text=No+Image";

  return (
    <article className="cart-item">
      <div className="cart-item-image">
        <img
          src={imageUrl}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "https://placehold.co/300x400?text=No+Image";
          }}
        />
      </div>

      <div className="cart-item-details">
        <h3>{product.name}</h3>

        <p className="cart-item-price">
          Rs. {Number(product.price).toLocaleString("en-PK")}
        </p>

        <p className="cart-item-size">
          Size: <strong>{item.size || "One Size"}</strong>
        </p>

        <p className="cart-item-stock">
          {availableStock > 0
            ? `${availableStock} available`
            : "Currently out of stock"}
        </p>

        <div className="cart-item-bottom">
          <div className="cart-quantity-control">
            <button
              disabled={item.quantity <= 1 || updating || removing}
              onClick={() =>
                onQuantityChange(product._id, item.quantity - 1, item.size)
              }
            >
              −
            </button>

            <span>{item.quantity}</span>

            <button
              disabled={updating || removing || item.quantity >= availableStock}
              onClick={() =>
                onQuantityChange(product._id, item.quantity + 1, item.size)
              }
            >
              +
            </button>
          </div>

          <button
            className="cart-remove-button"
            disabled={removing || updating}
            onClick={() => onRemove(product._id, item.size)}
          >
            Remove
          </button>
        </div>

        {updating && <small>Updating quantity...</small>}
        {removing && <small>Removing item...</small>}
      </div>

      <div className="cart-item-subtotal">
        <span>Subtotal</span>
        <strong>
          Rs. {(Number(product.price) * item.quantity).toLocaleString("en-PK")}
        </strong>
      </div>
    </article>
  );
}
