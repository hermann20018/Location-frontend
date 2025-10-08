import axios from "axios";
import { getToken } from "@/utils/auth";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3000", // ton URL de backend
});

// Intercepteur pour ajouter le token à chaque requête
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
