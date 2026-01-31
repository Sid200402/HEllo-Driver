import axiosInstance from "./axios";
import { ADMIN_ENDPOINTS } from "./constants";

// Settings API
export const settingsAPI = {
  getAll: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.SETTINGS.GET_ALL, { params }),
  
  create: (data: any) => 
    axiosInstance.post(ADMIN_ENDPOINTS.SETTINGS.CREATE, data),
  
  getById: (id: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.SETTINGS.GET_BY_ID}/${id}`),
  
  update: (id: string, data: any) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.SETTINGS.UPDATE}/${id}`, data),
};

// Bank Details API
export const bankDetailsAPI = {
  getAll: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.BANK_DETAILS.GET_ALL, { params }),
  
  create: (data: any) => 
    axiosInstance.post(ADMIN_ENDPOINTS.BANK_DETAILS.CREATE, data),
  
  getById: (id: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.BANK_DETAILS.GET_BY_ID}/${id}`),
  
  update: (id: string, data: any) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.BANK_DETAILS.UPDATE}/${id}`, data),
};

// Location APIs
export const locationAPI = {
  countries: {
    getAll: (params?: { page?: number; limit?: number }) => 
      axiosInstance.get(ADMIN_ENDPOINTS.LOCATIONS.COUNTRIES.GET_ALL, { params }),
    
    create: (data: any) => 
      axiosInstance.post(ADMIN_ENDPOINTS.LOCATIONS.COUNTRIES.CREATE, data),
  },
  
  states: {
    getAll: (params?: { page?: number; limit?: number }) => 
      axiosInstance.get(ADMIN_ENDPOINTS.LOCATIONS.STATES.GET_ALL, { params }),
    
    create: (data: any) => 
      axiosInstance.post(ADMIN_ENDPOINTS.LOCATIONS.STATES.CREATE, data),
  },
  
  cities: {
    getAll: (params?: { page?: number; limit?: number }) => 
      axiosInstance.get(ADMIN_ENDPOINTS.LOCATIONS.CITIES.GET_ALL, { params }),
    
    create: (data: any) => 
      axiosInstance.post(ADMIN_ENDPOINTS.LOCATIONS.CITIES.CREATE, data),
  },
};

// Email API
export const emailAPI = {
  send: (data: { to: string; subject: string; html: string }) => 
    axiosInstance.post(ADMIN_ENDPOINTS.EMAIL.SEND, data),
  
  getTemplates: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.EMAIL.TEMPLATES),
  
  getConfig: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.EMAIL.CONFIG),
};

// Reports API
export const reportsAPI = {
  paymentHistory: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.REPORTS.PAYMENT_HISTORY, { params }),
  
  loginHistory: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.REPORTS.LOGIN_HISTORY, { params }),
  
  feedbacks: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.REPORTS.FEEDBACKS, { params }),
};

// System Configuration API
export const systemAPI = {
  categories: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.CATEGORIES, { params }),
  
  serviceTypes: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES, { params }),
  
  taxMaster: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.TAX_MASTER, { params }),
  
  commissionMaster: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.COMMISSION_MASTER, { params }),
};

// Mobile & Web API
export const mobileWebAPI = {
  sliders: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.MOBILE_WEB.SLIDERS, { params }),
  
  notifications: (params?: { page?: number; limit?: number }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.MOBILE_WEB.NOTIFICATIONS, { params }),
  
  globalParameters: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS),
};

// Driver Applications API
export const applicationsAPI = {
  getStats: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.APPLICATIONS.STATS),
  
  getAll: (params?: { limit?: number; offset?: number; keyword?: string; status?: string }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.APPLICATIONS.GET_ALL, { params }),
  
  updateStatus: (id: string, data: { status: string; remarks?: string }) => 
    axiosInstance.patch(ADMIN_ENDPOINTS.APPLICATIONS.UPDATE_STATUS.replace(':id', id), data),
};

// Rides API
export const ridesAPI = {
  getStats: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.RIDES.STATS),
  
  getAll: (params?: { limit?: number; offset?: number; keyword?: string; status?: string }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.RIDES.GET_ALL, { params }),
  
  updateStatus: (id: string, data: { status: string; cancellationReason?: string }) => 
    axiosInstance.patch(ADMIN_ENDPOINTS.RIDES.UPDATE_STATUS.replace(':id', id), data),
  
  getSettings: () => 
    axiosInstance.get(ADMIN_ENDPOINTS.RIDES.SETTINGS),
  
  updateSettings: (data: any) => 
    axiosInstance.patch(ADMIN_ENDPOINTS.RIDES.SETTINGS, data),
};

// File Upload API
export const uploadAPI = {
  uploadFile: (file: FormData) => 
    axiosInstance.post(ADMIN_ENDPOINTS.UPLOADS, file, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// Banner Categories API
export const bannerCategoriesAPI = {
  getAll: (params?: { limit?: number; offset?: number; keyword?: string; status?: string[] }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.BANNER_CATEGORIES.GET_ALL, { params }),
  
  create: (data: any) => 
    axiosInstance.post(ADMIN_ENDPOINTS.BANNER_CATEGORIES.CREATE, data),
  
  getById: (id: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.BANNER_CATEGORIES.GET_BY_ID}/${id}`),
  
  update: (id: string, data: any) => 
    axiosInstance.put(`${ADMIN_ENDPOINTS.BANNER_CATEGORIES.UPDATE}/${id}`, data),
  
  updateStatus: (id: string, status: string) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.BANNER_CATEGORIES.UPDATE_STATUS}/${id}/status/${status}`),
};

// Banners API
export const bannersAPI = {
  getAll: (params?: { limit?: number; offset?: number; keyword?: string; status?: string[]; categoryId?: string }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.BANNERS.GET_ALL, { params }),
  
  create: (data: any) => 
    axiosInstance.post(ADMIN_ENDPOINTS.BANNERS.CREATE, data),
  
  getById: (id: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.BANNERS.GET_BY_ID}/${id}`),
  
  getByCategory: (categoryId: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.BANNERS.GET_BY_CATEGORY}/${categoryId}`),
  
  update: (id: string, data: any) => 
    axiosInstance.put(`${ADMIN_ENDPOINTS.BANNERS.UPDATE}/${id}`, data),
  
  updateStatus: (id: string, status: string) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.BANNERS.UPDATE_STATUS}/${id}/status/${status}`),
};

// Time Zone API
export const timeZoneAPI = {
  getAll: (params?: { limit?: number; offset?: number; search?: string; status?: string }) => 
    axiosInstance.get(ADMIN_ENDPOINTS.TIME_ZONES.GET_ALL, { params }),
  
  create: (data: any) => 
    axiosInstance.post(ADMIN_ENDPOINTS.TIME_ZONES.CREATE, data),
  
  getById: (id: string) => 
    axiosInstance.get(`${ADMIN_ENDPOINTS.TIME_ZONES.GET_BY_ID}/${id}`),
  
  update: (id: string, data: any) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.TIME_ZONES.UPDATE}/${id}`, data),
  
  updateStatus: (id: string, status: string) => 
    axiosInstance.patch(`${ADMIN_ENDPOINTS.TIME_ZONES.UPDATE_STATUS}/${id}/${status}`),
};