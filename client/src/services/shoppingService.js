import api from "./api";

// ==============================
// CART SERVICES
// ==============================

export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

export const addToCart = async (productId, size) => {
  const response = await api.post("/cart/add", {
    productId,
    size,
  });

  return response.data;
};

export const updateCartQuantity = async (productId, quantity, size) => {
  const response = await api.put(`/cart/update/${productId}`, {
    quantity,
    size,
  });

  return response.data;
};

export const removeFromCart = async (productId, size) => {
  const response = await api.delete(`/cart/remove/${productId}`, {
    data: { size },
  });

  return response.data;
};

// ==============================
// WISHLIST SERVICES
// ==============================

export const getWishlist = async () => {
  const response = await api.get("/wishlist");
  return response.data;
};

export const addToWishlist = async (productId) => {
  const response = await api.post("/wishlist/add", {
    productId,
  });

  return response.data;
};

export const removeFromWishlist = async (productId) => {
  const response = await api.delete(`/wishlist/remove/${productId}`);
  return response.data;
};

// ==============================
// CHECKOUT / ORDER SERVICES
// ==============================

export const checkout = async (address, paymentDetails = {}) => {
  const response = await api.post("/orders/checkout", {
    address,
    paymentMethod: paymentDetails.paymentMethod || "Cash on Delivery",
    transactionReference: paymentDetails.transactionReference || "",
  });

  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get("/orders/my-orders");
  return response.data;
};

// ==============================
// ADMIN ORDER SERVICES
// ==============================

export const getAllOrders = async () => {
  const response = await api.get("/orders/admin/all");
  return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(`/orders/admin/${orderId}/status`, {
    status,
  });

  return response.data;
};

// ==============================
// INQUIRY SERVICES
// ==============================

// Submit inquiry
export const submitInquiry = async (formData) => {
  const response = await api.post("/inquiries", formData);
  return response.data;
};

// Get customer inquiries
export const getMyInquiries = async () => {
  const response = await api.get("/inquiries/my-inquiries");
  return response.data;
};

// Admin: Get all inquiries
export const getAllInquiries = async () => {
  const response = await api.get("/inquiries");
  return response.data;
};

// Admin: Reply to inquiry
export const replyToInquiry = async (inquiryId, adminReply) => {
  const response = await api.put(`/inquiries/${inquiryId}/reply`, {
    adminReply,
  });

  return response.data;
};

// Admin: Delete inquiry
export const deleteInquiry = async (inquiryId) => {
  const response = await api.delete(`/inquiries/${inquiryId}`);
  return response.data;
};
