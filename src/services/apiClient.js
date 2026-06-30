import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;
const TOKEN_STORAGE_KEY = "access_token";

if (!API_BASE_URL) {
  throw new Error("Missing VITE_BASEURL_BACKEND environment variable");
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default apiClient;
