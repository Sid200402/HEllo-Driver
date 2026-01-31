import { createSlice } from '@reduxjs/toolkit';
import { ZoneState } from './types';
import * as thunks from './thunks';

const initialState: ZoneState = {
  zones: [],
  stats: null,
  loading: false,
  error: null,
};

const zoneSlice = createSlice({
  name: 'zones',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch zone stats
      .addCase(thunks.fetchZoneStats.fulfilled, (state, action) => {
        state.stats = action.payload.data || null;
      })
      
      // Fetch zones
      .addCase(thunks.fetchZones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchZones.fulfilled, (state, action) => {
        state.loading = false;
        state.zones = action.payload.data || [];
      })
      .addCase(thunks.fetchZones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch zones';
      })
      
      // Create zone
      .addCase(thunks.createZone.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.createZone.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.createZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create zone';
      })
      
      // Update zone
      .addCase(thunks.updateZone.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updateZone.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update zone';
      })
      
      // Update zone status
      .addCase(thunks.updateZoneStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updateZoneStatus.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateZoneStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update zone status';
      })
      
      // Delete zone
      .addCase(thunks.deleteZone.fulfilled, (state) => {
        state.loading = false;
      })
      
      // Activate/Deactivate zone
      .addCase(thunks.activateZone.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.deactivateZone.fulfilled, (state) => {
        state.loading = false;
      });
  },
});

export const { clearError } = zoneSlice.actions;
export default zoneSlice.reducer;