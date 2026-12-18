
import { useEffect, useState } from "react";

import {
  getWishlist,
  removeFromWishlist
} from "../services/shoppingService";

export default function Wishlist() {

  const [products, setProducts] = useState([]);

  const loadWishlist = async () => {
    try {
      const data = await getWishlist();
      setProducts(data.products || []);
    } catch (error) {
      console.log("Wishlist loading failed");
    }
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromWishlist(id);
      loadWishlist();
    } catch (error) {
      alert("Unable to remove product");
    }
  };

  return (
    <div className="page">

      <h1>My Wishlist</h1>

      {products.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        products.map((product) => (
          <div className="product-card" key={product._id}>

            <img
              src={product.image || "https://placehold.co/200"}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>Rs. {product.price}</p>

            <button
              onClick={() => handleRemove(product._id)}
            >
              Remove
            </button>

          </div>
        ))
      )}

    </div>
  );
}
