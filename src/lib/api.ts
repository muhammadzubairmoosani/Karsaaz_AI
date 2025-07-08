import axios from "axios";

// Create an axios instance
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000", // Change as needed
  timeout: 10000,
});

// Request interceptor: Attach token if available
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Example: handle 401 unauthorized globally
    if (error.response && error.response.status === 401) {
      // Optionally, redirect to login or clear auth state
      // window.location.href = "/login";
    }
    // Optionally, show a toast or notification here
    return Promise.reject(error);
  }
);

export default api; 