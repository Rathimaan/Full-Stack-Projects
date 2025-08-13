import axios from "axios";
import authService from "./authService";

const BASE_URL = process.env.REACT_APP_API_URL;
console.log("Base API URL:", BASE_URL);

const httpService = axios.create({
  baseURL: BASE_URL,
});

httpService.interceptors.request.use((config) => {
  const token = authService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default httpService;
