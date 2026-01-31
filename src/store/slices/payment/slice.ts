import { createSlice } from '@reduxjs/toolkit';
import { PaymentState } from './types';
import * as thunks from './thunks';

const initialState: PaymentState = {
  gateways: [],
  payments: [],
  stats: null,
  settings: [],
  loading: false,
  error: null,
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Gateways
      .addCase(thunks.fetchGateways.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchGateways.fulfilled, (state, action) => {
        state.loading = false;
        state.gateways = action.payload.result || [];
      })
      .addCase(thunks.fetchGateways.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch gateways';
      })
      
      // Payments
      .addCase(thunks.fetchPayments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload.result || [];
      })
      .addCase(thunks.fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch payments';
      })
      
      // Stats
      .addCase(thunks.fetchPaymentStats.fulfilled, (state, action) => {
        state.stats = action.payload.result || null;
      })
      
      // Settings
      .addCase(thunks.fetchPaymentSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchPaymentSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload.result || [];
      })
      .addCase(thunks.fetchPaymentSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch payment settings';
      })
      
      .addCase(thunks.createPaymentSettings.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.createPaymentSettings.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.result) {
          state.settings.push(action.payload.result);
        }
      })
      .addCase(thunks.createPaymentSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create payment settings';
      })
      
      .addCase(thunks.updatePaymentSettings.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updatePaymentSettings.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.settings.findIndex(s => s.id === action.meta.arg.id);
        if (index !== -1 && action.payload.result) {
          state.settings[index] = action.payload.result;
        }
      })
      .addCase(thunks.updatePaymentSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update payment settings';
      })
      
      .addCase(thunks.deletePaymentSettings.fulfilled, (state, action) => {
        state.settings = state.settings.filter(s => s.id !== action.payload.id);
      })
      
      // Create/Update operations
      .addCase(thunks.createGateway.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.createGateway.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.createGateway.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create gateway';
      })
      
      .addCase(thunks.updateGatewayConfig.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updateGatewayConfig.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateGatewayConfig.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update gateway config';
      })
      
      .addCase(thunks.updateGatewayStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updateGatewayStatus.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateGatewayStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update gateway status';
      })
      
      .addCase(thunks.updateGatewayMode.pending, (state) => {
        state.loading = true;
      })
      .addCase(thunks.updateGatewayMode.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(thunks.updateGatewayMode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update gateway mode';
      });
  },
});

export const { clearError } = paymentSlice.actions;
export default paymentSlice.reducer;