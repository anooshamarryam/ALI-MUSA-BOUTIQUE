import api from "./api";

// Get all categories
export const getCategories = () => {
  return api.get("/categories");
};

// Get one category by ID
export const getCategoryById = (id) => {
  return api.get(`/categories/${id}`);
};

// Add a new category
export const addCategory = (categoryData) => {
  return api.post("/categories", categoryData);
};

// Update a category
export const updateCategory = (id, categoryData) => {
  return api.put(`/categories/${id}`, categoryData);
};

// Delete a category
export const deleteCategory = (id) => {
  return api.delete(`/categories/${id}`);
};