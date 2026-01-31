import { createSlice } from "@reduxjs/toolkit";
import { TaxState } from "./types";
import { fetchTaxes, fetchTaxStats, createTax, updateTax, updateTaxStatus, fetchTaxById } from "./thunks";

const initialState: TaxState = {
  taxes: [],
  selectedTax: null,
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

const taxSlice = createSlice({
  name: "tax",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedTax: (state) => {
      state.selectedTax = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Taxes
      .addCase(fetchTaxes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaxes.fulfilled, (state, action) => {
        state.loading = false;
        state.taxes = action.payload.result || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchTaxes.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch taxes";
      })
      // Fetch Tax Stats
      .addCase(fetchTaxStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaxStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchTaxStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch tax stats";
      })
      // Create Tax
      .addCase(createTax.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTax.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data) {
          state.taxes.unshift(action.payload.data);
        }
      })
      .addCase(createTax.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to create tax";
      })
      // Update Tax
      .addCase(updateTax.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTax.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.taxes.findIndex(tax => tax.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.taxes[index] = { ...state.taxes[index], ...action.payload.data };
        }
      })
      .addCase(updateTax.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update tax";
      })
      // Update Tax Status
      .addCase(updateTaxStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTaxStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.taxes.findIndex(tax => tax.id === action.payload.id);
        if (index !== -1) {
          state.taxes[index].status = action.payload.status;
        }
      })
      .addCase(updateTaxStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update tax status";
      })
      // Fetch Tax By ID
      .addCase(fetchTaxById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaxById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTax = action.payload.data || null;
      })
      .addCase(fetchTaxById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch tax details";
      });
  },
});

export const { clearError, clearSelectedTax } = taxSlice.actions;
export default taxSlice.reducer;