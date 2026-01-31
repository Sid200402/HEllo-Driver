export const BASE_URL = import.meta.env.VITE_API_URL || "https://driverapi-dev.salday.com:3000/api/v1/";

export const AUTH_ENDPOINTS = {
  ADMIN_LOGIN_SEND_OTP: "auth/admin/login/send-otp",
  ADMIN_LOGIN_VERIFY_OTP: "auth/admin/login/verify-otp",
  USER_LOGOUT: "auth/user/logout",
  FORGOT_PASSWORD_SEND_OTP: "auth/admin/password/send-otp",
  FORGOT_PASSWORD_VERIFY_OTP: "auth/admin/password/verify-otp",
  FORGOT_PASSWORD_RESET: "auth/admin/password/reset",
};

export const ADMIN_ENDPOINTS = {
  SETTINGS: {
    GET_ALL: "settings",
    CREATE: "settings",
    GET_BY_ID: "settings",
    UPDATE: "settings",
  },
  DASHBOARD: {
    OVERVIEW: "dashboard/overview",
  },
  DRIVERS: {
    GET_ALL: "drivers",
    UPDATE: "drivers",
    APPROVE: "drivers/:id/approve",
    REJECT: "drivers/:id/reject",
    SUSPEND: "drivers/:id/suspend",
    ACTIVATE: "drivers/:id/activate",
  },
  USERS: {
    GET_ALL: "user-details",
    GET_BY_ID: "user-details",
    GET_PROFILE: "user-details/profile",
    UPDATE: "user-details",
  },
  RIDES: {
    GET_ALL: "rides/admin/all",
    STATS: "rides/stats",
    UPDATE_STATUS: "rides/:id/status",
    SETTINGS: "settings/ride-settings",
  },
  BANK_DETAILS: {
    GET_ALL: "bank-details",
    CREATE: "bank-details",
    GET_BY_ID: "bank-details",
    UPDATE: "bank-details",
  },
  LOCATIONS: {
    COUNTRIES: {
      GET_ALL: "country",
      CREATE: "country",
    },
    STATES: {
      GET_ALL: "state",
      CREATE: "state",
    },
    CITIES: {
      GET_ALL: "city",
      CREATE: "city",
    },
  },
  EMAIL: {
    SEND: "email/send",
    TEMPLATES: "email/templates",
    CONFIG: "email/config",
  },
  PAGES: {
    GET_ALL: "pages",
    CREATE: "pages",
    GET_BY_ID: "pages",
  },
  REPORTS: {
    PAYMENT_HISTORY: "payment-history",
    LOGIN_HISTORY: "login-history",
    FEEDBACKS: "feedbacks",
  },
  PAYMENT: {
    GATEWAYS: "payment-gateway",
    HISTORY: "payment-history",
    SETTINGS: "payment-settings",
  },
  ZONES: {
    GET_ALL: "zones",
    CREATE: "zones",
    GET_BY_ID: "zones",
    UPDATE: "zones",
    DELETE: "zones",
    ACTIVATE: "zones",
    DEACTIVATE: "zones",
    DETECT: "zones/detect",
    PRICING: "zones",
  },
  SYSTEM: {
    CATEGORIES: "category",
    SERVICE_TYPES: "service-types/admin",
    SERVICE_TYPES_STATS: "service-types/stats",
    TAX_MASTER: "tax-master",
    COMMISSION_MASTER: "commission-master",
  },
  MOBILE_WEB: {
    SLIDERS: "sliders",
    NOTIFICATIONS: "notifications",
    GLOBAL_PARAMETERS: "global-parameters",
  },
  APPLICATIONS: {
    GET_ALL: "applications",
    GET_BY_ID: "applications",
    UPDATE_STATUS: "applications/status",
    UPDATE_DOCUMENT_STATUS: "applications/documents/status",
    STATS: "applications/dashboard/stats",
  },
  BANNER_CATEGORIES: {
    GET_ALL: "banner-categories",
    CREATE: "banner-categories",
    GET_BY_ID: "banner-categories",
    UPDATE: "banner-categories",
    UPDATE_STATUS: "banner-categories",
  },
  BANNERS: {
    GET_ALL: "banners",
    CREATE: "banners",
    GET_BY_ID: "banners",
    GET_BY_CATEGORY: "banners/category",
    UPDATE: "banners",
    UPDATE_STATUS: "banners",
  },
  UPLOADS: "uploads/file",
  TIME_ZONES: {
    GET_ALL: "time-zone",
    CREATE: "time-zone",
    GET_BY_ID: "time-zone",
    UPDATE: "time-zone",
    UPDATE_STATUS: "time-zone",
  },
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER_DATA: "userData",
};