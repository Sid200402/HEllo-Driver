import { createSlice } from "@reduxjs/toolkit";
import { ServiceTypeState } from "./types";
import { fetchServiceTypes, fetchServiceTypeStats, createServiceType, updateServiceType, updateServiceTypeStatus, fetchServiceTypeById, fetchCities } from "./thunks";

const initialState: ServiceTypeState = {
  serviceTypes: [],
  selectedServiceType: null,
  stats: null,
  cities: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const serviceTypesSlice = createSlice({
  name: "serviceTypes",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedServiceType: (state) => {
      state.selectedServiceType = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Service Types
      .addCase(fetchServiceTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.serviceTypes = action.payload.data?.data || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.data?.count || 0,
          totalPages: Math.ceil((action.payload.data?.count || 0) / 10),
        };
      })
      .addCase(fetchServiceTypes.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch service types";
      })
      // Fetch Service Type Stats
      .addCase(fetchServiceTypeStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceTypeStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.data?.data || action.payload.data || action.payload;
      })
      .addCase(fetchServiceTypeStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch service type stats";
      })
      // Create Service Type
      .addCase(createServiceType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createServiceType.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data) {
          state.serviceTypes.unshift(action.payload.data);
        }
      })
      .addCase(createServiceType.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to create service type";
      })
      // Update Service Type
      .addCase(updateServiceType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateServiceType.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.serviceTypes.findIndex(serviceType => serviceType.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.serviceTypes[index] = { ...state.serviceTypes[index], ...action.payload.data };
        }
      })
      .addCase(updateServiceType.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update service type";
      })
      // Update Service Type Status
      .addCase(updateServiceTypeStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateServiceTypeStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.serviceTypes.findIndex(serviceType => serviceType.id === action.payload.id);
        if (index !== -1) {
          state.serviceTypes[index].status = action.payload.status;
        }
      })
      .addCase(updateServiceTypeStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update service type status";
      })
      // Fetch Service Type By ID
      .addCase(fetchServiceTypeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceTypeById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedServiceType = action.payload.data || null;
      })
      .addCase(fetchServiceTypeById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch service type details";
      })
      // Fetch Cities
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.cities = action.payload.data?.result || [];
      });
  },
});

export const { clearError, clearSelectedServiceType } = serviceTypesSlice.actions;
export default serviceTypesSlice.reducer;