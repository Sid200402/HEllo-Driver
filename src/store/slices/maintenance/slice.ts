import { createSlice } from '@reduxjs/toolkit';
import { MaintenanceState } from './types';
import * as thunks from './thunks';

const initialState: MaintenanceState = {
  config: null,
  history: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const maintenanceSlice = createSlice({
  name: 'maintenance',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(thunks.fetchMaintenanceConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchMaintenanceConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload.data;
      })
      .addCase(thunks.fetchMaintenanceConfig.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to fetch maintenance config';
      })
      .addCase(thunks.updateMaintenanceConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateMaintenanceConfig.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && state.config) {
          Object.assign(state.config, action.payload.data);
        }
      })
      .addCase(thunks.updateMaintenanceConfig.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to update maintenance config';
      })
      .addCase(thunks.enableMaintenance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.enableMaintenance.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data?.config) {
          state.config = action.payload.data.config;
        }
      })
      .addCase(thunks.enableMaintenance.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to enable maintenance mode';
      })
      .addCase(thunks.disableMaintenance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.disableMaintenance.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data?.config) {
          state.config = action.payload.data.config;
        }
      })
      .addCase(thunks.disableMaintenance.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to disable maintenance mode';
      })
      .addCase(thunks.fetchMaintenanceHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchMaintenanceHistory.fulfilled, (state, action) => {
        state.loading = false;
        // Handle nested API response structure: response.data.data.data
        const responseData = action.payload.data?.data || action.payload.data;
        state.history = responseData?.data || responseData || [];
        if (responseData?.total) {
          state.pagination.total = responseData.total;
          state.pagination.totalPages = responseData.totalPages || Math.ceil(responseData.total / state.pagination.limit);
        }
      })
      .addCase(thunks.fetchMaintenanceHistory.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to fetch maintenance history';
      });
  },
});

export const { clearError } = maintenanceSlice.actions;
export default maintenanceSlice.reducer;