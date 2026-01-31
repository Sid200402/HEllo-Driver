import { createSlice } from "@reduxjs/toolkit";
import { PromoCodesState } from "./types";
import {
  fetchPromoCodes,
  fetchPromoStats,
  fetchRedemptions,
  createPromoCode
} from "./thunks";

const initialState: PromoCodesState = {
  promoCodes: [],
  stats: {
    activePromos: 0,
    expiringThisMonth: 0,
    totalRedemptions: 0,
    redemptionGrowth: 0,
    totalDiscountGiven: 0,
    activeUsers: 0
  },
  redemptions: [],
  loading: false,
  error: null,
};

const promoCodesSlice = createSlice({
  name: "promoCodes",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch promo codes
      .addCase(fetchPromoCodes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPromoCodes.fulfilled, (state, action) => {
        state.loading = false;
        const responseData = action.payload.data;
        state.promoCodes = Array.isArray(responseData?.result) ? responseData.result : [];
      })
      .addCase(fetchPromoCodes.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch promo codes";
      })
      // Fetch stats
      .addCase(fetchPromoStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPromoStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.data || {
          activePromos: 0,
          expiringThisMonth: 0,
          totalRedemptions: 0,
          redemptionGrowth: 0,
          totalDiscountGiven: 0,
          activeUsers: 0
        };
      })
      .addCase(fetchPromoStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch stats";
      })
      // Fetch redemptions
      .addCase(fetchRedemptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRedemptions.fulfilled, (state, action) => {
        state.loading = false;
        state.redemptions = Array.isArray(action.payload.data) ? action.payload.data : [];
      })
      .addCase(fetchRedemptions.rejected, (state, action) => {
        state.loading = false;
        state.redemptions = [];
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch redemptions";
      })
      // Create promo code
      .addCase(createPromoCode.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.promoCodes.unshift(action.payload.data);
        }
      });
  },
});

export const { clearError } = promoCodesSlice.actions;
export default promoCodesSlice.reducer;