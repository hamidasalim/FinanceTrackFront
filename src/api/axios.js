import axios from "axios";

// Set VITE_API_URL in .env to use another backend
export const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
});

// Automatically attach JWT to each request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
