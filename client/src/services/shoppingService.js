
import api from "./api";

// Cart
export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

export const addToCart = async (productId) => {
  const response = await api.post("/cart/add", {
    productId
  });

  return response.data;
};

export const removeFromCart = async (productId) => {
  const response = await api.delete(
    `/cart/remove/${productId}`
  );

  return response.data;
};

// Wishlist
export const getWishlist = async () => {
  const response = await api.get("/wishlist");
  return response.data;
};

export const addToWishlist = async (productId) => {
  const response = await api.post("/wishlist/add", {
    productId
  });

  return response.data;
};

export const removeFromWishlist = async (productId) => {
  const response = await api.delete(
    `/wishlist/remove/${productId}`
  );

  return response.data;
};

// Orders
export const checkout = async (address) => {
  const response = await api.post("/orders/checkout", {
    address
  });

  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get("/orders/my-orders");
  return response.data;
};
