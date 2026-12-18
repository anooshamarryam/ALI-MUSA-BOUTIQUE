
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { checkout } from "../services/shoppingService";

export default function Checkout() {

  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await checkout(address);

      setMessage("Order placed successfully!");

      navigate("/orders");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Checkout failed"
      );
    }
  };

  return (
    <div className="page">

      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>

        <label>Delivery Address</label>

        <textarea
          placeholder="Enter your complete address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button type="submit">
          Place Order
        </button>

      </form>

      <p>{message}</p>

    </div>
  );
}
