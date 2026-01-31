import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/api/axios";
import { AUTH_ENDPOINTS, STORAGE_KEYS } from "../../lib/api/constants";

interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  isAuthenticated: !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
  user: (() => {
    try {
      const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  })(),
  loading: false,
  error: null,
};

export const adminLoginSendOTP = createAsyncThunk(
  "auth/adminLoginSendOTP",
  async (credentials: { loginId: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(AUTH_ENDPOINTS.ADMIN_LOGIN_SEND_OTP, credentials);
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Admin Login - Verify OTP
export const adminLoginVerifyOTP = createAsyncThunk(
  "auth/adminLoginVerifyOTP",
  async (data: { loginId: string; otp: string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(AUTH_ENDPOINTS.ADMIN_LOGIN_VERIFY_OTP, data);
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Logout
export const logout = createAsyncThunk("auth/logout", async () => {
  await axiosInstance.post(AUTH_ENDPOINTS.USER_LOGOUT);
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCredentials: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, action.payload.token);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(action.payload.user));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminLoginSendOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminLoginSendOTP.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(adminLoginSendOTP.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Login failed";
      })
      // Admin Login Verify OTP
      .addCase(adminLoginVerifyOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminLoginVerifyOTP.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        const responseData = action.payload.data;
        state.user = responseData?.account;
        const token = responseData?.tokens?.accessToken;
        const refreshToken = responseData?.tokens?.refreshToken;
        if (token) {
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
          localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(state.user));
        }
        if (refreshToken) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
        }
      })
      .addCase(adminLoginVerifyOTP.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "OTP verification failed";
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
      });
  },
});

export const { clearError, setCredentials } = authSlice.actions;
export default authSlice.reducer;