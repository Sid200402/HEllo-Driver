import axios from "axios";
import { BASE_URL, STORAGE_KEYS } from "./constants";
import { tokenManager } from '@/lib/auth/tokenManager';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = tokenManager.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Don't override Content-Type for FormData
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }
  
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => {
    if (response.data && response.data.success === false) {
      const errorObj = {
        status: response.status,
        statusCode: response.status,
        message: response.data.message || response.data.messageId || "Request failed",
        data: response.data
      };
      return Promise.reject(errorObj);
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    if (error?.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const newToken = await tokenManager.refreshToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        tokenManager.clearTokens();
        localStorage.removeItem(STORAGE_KEYS.USER_DATA);
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }
    
    // Handle network errors (no internet/server down)
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || !error.response) {
      const errorObj = {
        status: 0,
        statusCode: 0,
        message: "This is us, not you. Server error. 🤖💔",
        data: null
      };
      return Promise.reject(errorObj);
    }
    
    const errorObj = {
      status: error?.response?.status,
      statusCode: error?.response?.status,
      message: error?.response?.data?.message || error?.response?.data?.messageId || error?.message || "An unexpected error occurred",
      data: error?.response?.data
    };
    
    return Promise.reject(errorObj);
  }
);

export default axiosInstance;