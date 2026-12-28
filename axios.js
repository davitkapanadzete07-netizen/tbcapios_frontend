import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000/api";

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("apios_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      try {
        localStorage.removeItem("apios_token");
        localStorage.removeItem("apios_user");
      } catch {
        // Ignore storage errors
      }
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      "სერვერთან დაკავშირება ვერ მოხერხდა";

    return Promise.reject(new Error(message));
  }
);

export default api;