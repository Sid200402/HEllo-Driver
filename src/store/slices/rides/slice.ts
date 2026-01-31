import { createSlice } from "@reduxjs/toolkit";
import { RideState } from "./types";
import { fetchRides, fetchRideStats, updateRideStatus } from "./thunks";

const initialState: RideState = {
  rides: [],
  selectedRide: null,
  stats: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const ridesSlice = createSlice({
  name: "rides",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedRide: (state) => {
      state.selectedRide = null;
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
        state.rides = action.payload.data?.data?.result || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.data?.data?.count || 0,
          totalPages: Math.ceil((action.payload.data?.data?.count || 0) / 10),
        };
      })
      .addCase(fetchRides.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch rides";
      })
      // Fetch Ride Stats
      .addCase(fetchRideStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRideStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.data?.data || action.payload;
      })
      .addCase(fetchRideStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch ride stats";
      })
      // Update Ride Status
      .addCase(updateRideStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateRideStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.rides.findIndex(ride => ride.ride_id === action.payload.id);
        if (index !== -1) {
          state.rides[index].ride_status = action.payload.status;
          if (action.payload.cancellationReason) {
            state.rides[index].ride_cancellationReason = action.payload.cancellationReason;
          }
        }
      })
      .addCase(updateRideStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update ride status";
      });
  },
});

export const { clearError, clearSelectedRide } = ridesSlice.actions;
export default ridesSlice.reducer;