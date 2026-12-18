import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach login token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Let Axios automatically set the correct Content-Type.
    // JSON requests get application/json.
    // FormData requests get multipart/form-data with boundary.

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
