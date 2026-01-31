import { createSlice } from "@reduxjs/toolkit";
import { FaqCategoryState } from "./types";
import { fetchFaqCategories, createFaqCategory, updateFaqCategory, updateFaqCategoryStatus, fetchFaqCategoryById } from "./thunks";

const initialState: FaqCategoryState = {
  categories: [],
  selectedCategory: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const faqCategoriesSlice = createSlice({
  name: "faqCategories",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedCategory: (state) => {
      state.selectedCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch FAQ Categories
      .addCase(fetchFaqCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqCategories.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload.data?.data || action.payload.data || action.payload;
        state.categories = Array.isArray(data) ? data : [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.data?.count || action.payload.count || 0,
          totalPages: Math.ceil((action.payload.data?.count || action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchFaqCategories.rejected, (state, action) => {
        state.loading = false;
        state.categories = [];
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch FAQ categories";
      })
      // Create FAQ Category
      .addCase(createFaqCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createFaqCategory.fulfilled, (state, action) => {
        state.loading = false;
        const newCategory = action.payload.data || action.payload;
        if (newCategory && Array.isArray(state.categories)) {
          state.categories.unshift(newCategory);
        }
      })
      .addCase(createFaqCategory.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to create FAQ category";
      })
      // Update FAQ Category
      .addCase(updateFaqCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFaqCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.categories.findIndex(cat => cat.id === action.payload.id);
        const updatedData = action.payload.data || action.payload;
        if (index !== -1 && updatedData) {
          state.categories[index] = { ...state.categories[index], ...updatedData };
        }
      })
      .addCase(updateFaqCategory.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update FAQ category";
      })
      // Update FAQ Category Status
      .addCase(updateFaqCategoryStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFaqCategoryStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.categories.findIndex(cat => cat.id === action.payload.id);
        if (index !== -1) {
          state.categories[index].status = action.payload.status;
        }
      })
      .addCase(updateFaqCategoryStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update FAQ category status";
      })
      // Fetch FAQ Category By ID
      .addCase(fetchFaqCategoryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqCategoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategory = action.payload.data || action.payload || null;
      })
      .addCase(fetchFaqCategoryById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch FAQ category details";
      });
  },
});

export const { clearError, clearSelectedCategory } = faqCategoriesSlice.actions;
export default faqCategoriesSlice.reducer;