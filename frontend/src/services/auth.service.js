import axios from "axios";
import { TokenService } from "./token.service";

const API_URL = import.meta.env.VITE_API_URL || "http://istichara.test";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = TokenService.getToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const AuthService = {
  async login(email, password) {
    try {
      const response = await api.post("/login", { email, password });
      if (response.data.token) {
        TokenService.setToken(response.data.token);
      }
      if (response.data.user) {
        TokenService.setUser(response.data.user);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || "Une erreur est survenue lors de la connexion.";
    }
  },

  async logout() {
    TokenService.clearAuth();
  },
  
  api 
};
