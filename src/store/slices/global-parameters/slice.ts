import { createSlice } from '@reduxjs/toolkit';
import { GlobalParametersState } from './types';
import * as thunks from './thunks';

const initialState: GlobalParametersState = {
  parameters: null,
  loading: false,
  error: null,
};

const globalParametersSlice = createSlice({
  name: 'globalParameters',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(thunks.fetchGlobalParameters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchGlobalParameters.fulfilled, (state, action) => {
        state.loading = false;
        state.parameters = action.payload.data?.data || action.payload.data;
      })
      .addCase(thunks.fetchGlobalParameters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch global parameters';
      })
      .addCase(thunks.updateGlobalParameters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateGlobalParameters.fulfilled, (state, action) => {
        state.loading = false;
        // Update the parameters with the response data
        if (action.payload.data) {
          state.parameters = action.payload.data;
        }
      })
      .addCase(thunks.updateGlobalParameters.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        if (payload?.data?.errors) {
          state.error = payload.data.errors.join(', ');
        } else {
          state.error = payload?.message || action.error.message || 'Failed to update global parameters';
        }
      })
      .addCase(thunks.updateCurrency.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateCurrency.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && state.parameters) {
          state.parameters.defaultCurrency = action.payload.data.defaultCurrency;
        }
      })
      .addCase(thunks.updateCurrency.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update currency';
      })
      .addCase(thunks.updateDistanceUnit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateDistanceUnit.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && state.parameters) {
          state.parameters.distanceUnit = action.payload.data.distanceUnit;
        }
      })
      .addCase(thunks.updateDistanceUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update distance unit';
      })
      .addCase(thunks.updateTemperatureUnit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateTemperatureUnit.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && state.parameters) {
          state.parameters.temperatureUnit = action.payload.data.temperatureUnit;
        }
      })
      .addCase(thunks.updateTemperatureUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update temperature unit';
      });
  },
});

export const { clearError } = globalParametersSlice.actions;
export default globalParametersSlice.reducer;