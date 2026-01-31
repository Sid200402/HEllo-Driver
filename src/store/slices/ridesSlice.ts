import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/api/axios";
import { ADMIN_ENDPOINTS } from "../../lib/api/constants";

interface RidesState {
  rides: any[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

const initialState: RidesState = {
  rides: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
};

// Get All Rides
export const fetchRides = createAsyncThunk(
  "rides/fetchRides",
  async (params: { page?: number; limit?: number } = {}) => {
    const { page = 1, limit = 10 } = params;
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.RIDES.GET_ALL}?page=${page}&limit=${limit}`);
    return response.data;
  }
);

// Create Ride
export const createRide = createAsyncThunk(
  "rides/createRide",
  async (rideData: any) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.RIDES.CREATE, rideData);
    return response.data;
  }
);

// Get Ride by ID
export const fetchRideById = createAsyncThunk(
  "rides/fetchRideById",
  async (id: string) => {
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.RIDES.GET_BY_ID}/${id}`);
    return response.data;
  }
);

// Update Ride
export const updateRide = createAsyncThunk(
  "rides/updateRide",
  async ({ id, data }: { id: string; data: any }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.RIDES.UPDATE}/${id}`, data);
    return response.data;
  }
);

const ridesSlice = createSlice({
  name: "rides",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Rides
      .addCase(fetchRides.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRides.fulfilled, (state, action) => {
        state.loading = false;
        state.rides = action.payload.data || [];
        state.pagination = {
          page: action.payload.page || 1,
          limit: action.payload.limit || 10,
          total: action.payload.total || 0,
        };
      })
      .addCase(fetchRides.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch rides";
      })
      // Create Ride
      .addCase(createRide.fulfilled, (state, action) => {
        state.rides.unshift(action.payload.data);
      })
      // Update Ride
      .addCase(updateRide.fulfilled, (state, action) => {
        const index = state.rides.findIndex(ride => ride.id === action.meta.arg.id);
        if (index !== -1) {
          state.rides[index] = { ...state.rides[index], ...action.payload.data };
        }
      });
  },
});

export const { clearError } = ridesSlice.actions;
export default ridesSlice.reducer;