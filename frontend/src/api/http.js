import axios from "axios";

const http = axios.create({
  baseURL: process.env.REACT_APP_API || "http://localhost:5000",
  withCredentials: true,
});

// Optional: basic logger
http.interceptors.response.use(
  (r) => r,
  (e) => {
    console.error("API error:", e?.response?.data || e.message);
    return Promise.reject(e);
  }
);

export default http;
