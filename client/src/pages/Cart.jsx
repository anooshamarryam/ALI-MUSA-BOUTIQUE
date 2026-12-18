
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getCart,
  removeFromCart
} from "../services/shoppingService";

import CartItem from "../components/CartItem";

export default function Cart() {

  const [cart, setCart] = useState({ items: [] });

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (error) {
      console.log("Cart loading failed");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromCart(id);
      loadCart();
    } catch (error) {
      alert("Unable to remove product");
    }
  };

  const total = cart.items.reduce(
    (sum, item) => {
      if (!item.product) return sum;

      return sum + item.product.price * item.quantity;
    },
    0
  );

  return (
    <div className="page">

      <h1>My Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onRemove={handleRemove}
            />
          ))}

          <h2>Total: Rs. {total}</h2>

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </>
      )}

    </div>
  );
}
