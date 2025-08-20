// axiosConfig.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5254", // Your backend URL
});

// Add Authorization header dynamically
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("accessToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;