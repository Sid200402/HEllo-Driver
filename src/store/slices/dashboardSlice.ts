import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/api/axios";
import { ADMIN_ENDPOINTS } from "../../lib/api/constants";

interface DashboardState {
  overview: any;
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  overview: null,
  loading: false,
  error: null,
};

// Get Dashboard Overview
export const fetchDashboardOverview = createAsyncThunk(
  "dashboard/fetchOverview",
  async () => {
    const response = await axiosInstance.get(ADMIN_ENDPOINTS.DASHBOARD.OVERVIEW);
    return response.data;
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardOverview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.overview = action.payload.data;
      })
      .addCase(fetchDashboardOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch dashboard data";
      });
  },
});

export const { clearError } = dashboardSlice.actions;
export default dashboardSlice.reducer;