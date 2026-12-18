import api from "./api";

// Get all products
export const getProducts = () => {
  return api.get("/products");
};

// Get one product by ID
export const getProductById = (id) => {
  return api.get(`/products/${id}`);
};

// Get featured products
export const getFeaturedProducts = () => {
  return api.get("/products/featured");
};

// Search products
export const searchProducts = (keyword) => {
  return api.get(
    `/products/search?keyword=${encodeURIComponent(keyword)}`
  );
};

// Add a new product
export const addProduct = (productData) => {
  return api.post("/products", productData);
};

// Update a product
export const updateProduct = (id, productData) => {
  return api.put(`/products/${id}`, productData);
};

// Delete a product
export const deleteProduct = (id) => {
  return api.delete(`/products/${id}`);
};