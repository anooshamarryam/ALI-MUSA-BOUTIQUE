import axios from "axios";

export const SERVER_URL =
  "https://ali-musa-boutique-production-5190be86.up.railway.app";

const api = axios.create({
  baseURL: `${SERVER_URL}/api`,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
