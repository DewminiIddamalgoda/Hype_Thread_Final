// frontend/src/api/api.js

import axios from "axios";

/**
 * API Configuration
 * You can set this in .env file like:
 * In dev: REACT_APP_API_URL=http://localhost:5000/api
 * - Keep baseURL = "/api" and add "proxy": "http://localhost:5000" in package.json
 * If not set, it defaults to /api (works if you have proxy in package.json)
 * In prod:
 * - Set REACT_APP_API_URL to your backend origin (e.g., https://api.yourdomain.com/api)
 */

const baseURL = process.env.REACT_APP_API_URL || "/api";

// Create axios instance
const client = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
});

// Add request interceptor to include auth token
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("userToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Back-compat shims so old code like `api.get("/tshirts")` continues to work
const api = {
  client,
  get: (...args) => client.get(...args),
  post: (...args) => client.post(...args),
  put: (...args) => client.put(...args),
  delete: (...args) => client.delete(...args),

  // T-Shirt API methods
  async getTShirts() {
    const res = await client.get("/tshirts");
    return res.data.items || res.data || [];
  },

  async createTShirt(formData) {
    const res = await client.post("/tshirts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.item || res.data;
  },

  async updateTShirt(id, formDataOrJson) {
    const isFormData = typeof FormData !== "undefined" && formDataOrJson instanceof FormData;
    const res = await client.put(`/tshirts/${id}`, formDataOrJson, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return res.data.item || res.data;
  },

  async deleteTShirt(id) {
    const res = await client.delete(`/tshirts/${id}`);
    return res.data;
  },

  async getCustomizationReport(params = {}) {
    const res = await client.get("/tshirts/report", { params });
    return res.data;
  },

  // Auth API methods
  async login(email, password) {
    const res = await client.post("/auth/login", { email, password });
    return res.data;
  },

  async register(username, email, password) {
    const res = await client.post("/auth/register", { username, email, password });
    return res.data;
  },

  async logout() {
    const res = await client.post("/auth/logout");
    return res.data;
  },
};

export default api;
export { client as apiClient };
