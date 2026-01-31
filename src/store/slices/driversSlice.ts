import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/api/axios";
import { ADMIN_ENDPOINTS } from "../../lib/api/constants";

interface DriversState {
  drivers: any[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

const initialState: DriversState = {
  drivers: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
};

// Get All Drivers
export const fetchDrivers = createAsyncThunk(
  "drivers/fetchDrivers",
  async (params: { page?: number; limit?: number } = {}) => {
    const { page = 1, limit = 10 } = params;
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.DRIVERS.GET_ALL}?page=${page}&limit=${limit}`);
    return response.data;
  }
);

// Update Driver
export const updateDriver = createAsyncThunk(
  "drivers/updateDriver",
  async ({ id, data }: { id: string; data: any }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.DRIVERS.UPDATE}/${id}`, data);
    return response.data;
  }
);

// Approve Driver
export const approveDriver = createAsyncThunk(
  "drivers/approveDriver",
  async (id: string) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.DRIVERS.APPROVE.replace(":id", id));
    return { id, ...response.data };
  }
);

// Reject Driver
export const rejectDriver = createAsyncThunk(
  "drivers/rejectDriver",
  async (id: string) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.DRIVERS.REJECT.replace(":id", id));
    return { id, ...response.data };
  }
);

// Suspend Driver
export const suspendDriver = createAsyncThunk(
  "drivers/suspendDriver",
  async (id: string) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.DRIVERS.SUSPEND.replace(":id", id));
    return { id, ...response.data };
  }
);

// Activate Driver
export const activateDriver = createAsyncThunk(
  "drivers/activateDriver",
  async (id: string) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.DRIVERS.ACTIVATE.replace(":id", id));
    return { id, ...response.data };
  }
);

const driversSlice = createSlice({
  name: "drivers",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Drivers
      .addCase(fetchDrivers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDrivers.fulfilled, (state, action) => {
        state.loading = false;
        state.drivers = action.payload.data || [];
        state.pagination = {
          page: action.payload.page || 1,
          limit: action.payload.limit || 10,
          total: action.payload.total || 0,
        };
      })
      .addCase(fetchDrivers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch drivers";
      })
      // Update Driver
      .addCase(updateDriver.fulfilled, (state, action) => {
        const index = state.drivers.findIndex(driver => driver.id === action.meta.arg.id);
        if (index !== -1) {
          state.drivers[index] = { ...state.drivers[index], ...action.payload.data };
        }
      })
      // Approve Driver
      .addCase(approveDriver.fulfilled, (state, action) => {
        const index = state.drivers.findIndex(driver => driver.id === action.payload.id);
        if (index !== -1) {
          state.drivers[index].status = "APPROVED";
        }
      })
      // Reject Driver
      .addCase(rejectDriver.fulfilled, (state, action) => {
        const index = state.drivers.findIndex(driver => driver.id === action.payload.id);
        if (index !== -1) {
          state.drivers[index].status = "REJECTED";
        }
      })
      // Suspend Driver
      .addCase(suspendDriver.fulfilled, (state, action) => {
        const index = state.drivers.findIndex(driver => driver.id === action.payload.id);
        if (index !== -1) {
          state.drivers[index].status = "SUSPENDED";
        }
      })
      // Activate Driver
      .addCase(activateDriver.fulfilled, (state, action) => {
        const index = state.drivers.findIndex(driver => driver.id === action.payload.id);
        if (index !== -1) {
          state.drivers[index].status = "ACTIVE";
        }
      });
  },
});

export const { clearError } = driversSlice.actions;
export default driversSlice.reducer;