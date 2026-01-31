import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TimeZone, TimeZoneState } from './types';
import * as thunks from './thunks';

const initialState: TimeZoneState = {
  timeZones: [],
  loading: false,
  error: null,
};

const timeZoneSlice = createSlice({
  name: 'timeZones',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(thunks.fetchTimeZones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchTimeZones.fulfilled, (state, action) => {
        state.loading = false;
        state.timeZones = action.payload;
      })
      .addCase(thunks.fetchTimeZones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(thunks.createTimeZone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.createTimeZone.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.createTimeZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(thunks.updateTimeZone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateTimeZone.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateTimeZone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(thunks.updateTimeZoneStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateTimeZoneStatus.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateTimeZoneStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = timeZoneSlice.actions;
export default timeZoneSlice.reducer;