
export default function CartItem({ item, onRemove }) {

  const product = item.product;

  if (!product) return null;

  return (
    <div className="cart-item">

      <img
        src={product.image || "https://placehold.co/100"}
        alt={product.name}
      />

      <div>
        <h3>{product.name}</h3>

        <p>Price: Rs. {product.price}</p>

        <p>Quantity: {item.quantity}</p>

        <button onClick={() => onRemove(product._id)}>
          Remove
        </button>
      </div>

    </div>
  );
}
