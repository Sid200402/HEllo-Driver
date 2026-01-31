import { createSlice } from "@reduxjs/toolkit";
import { PageState } from "./types";
import { fetchPages, createPage, updatePage, updatePageStatus, fetchPageById, deletePage } from "./thunks";

const initialState: PageState = {
  pages: [],
  selectedPage: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const pageSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedPage: (state) => {
      state.selectedPage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPages.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload.data?.data || action.payload.data || action.payload;
        state.pages = Array.isArray(data) ? data : [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.data?.total || action.payload.total || 0,
          totalPages: Math.ceil((action.payload.data?.total || action.payload.total || 0) / 10),
        };
      })
      .addCase(fetchPages.rejected, (state, action) => {
        state.loading = false;
        state.pages = [];
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch pages";
      })
      .addCase(createPage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPage.fulfilled, (state, action) => {
        state.loading = false;
        const newPage = action.payload.data || action.payload;
        if (newPage && Array.isArray(state.pages)) {
          state.pages.unshift(newPage);
        }
      })
      .addCase(createPage.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to create page";
      })
      .addCase(updatePage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePage.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.pages.findIndex(page => page.id === action.payload.id);
        const updatedData = action.payload.data || action.payload;
        if (index !== -1 && updatedData) {
          state.pages[index] = { ...state.pages[index], ...updatedData };
        }
      })
      .addCase(updatePage.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update page";
      })
      .addCase(updatePageStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePageStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.pages.findIndex(page => page.id === action.payload.id);
        if (index !== -1) {
          state.pages[index].status = action.payload.status;
        }
      })
      .addCase(updatePageStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update page status";
      })
      .addCase(fetchPageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPageById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPage = action.payload.data || action.payload || null;
      })
      .addCase(fetchPageById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch page details";
      })
      .addCase(deletePage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePage.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.pages.findIndex(page => page.id === action.payload.id);
        if (index !== -1) {
          state.pages[index].status = 'DELETED';
        }
      })
      .addCase(deletePage.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to delete page";
      });
  },
});

export const { clearError, clearSelectedPage } = pageSlice.actions;
export default pageSlice.reducer;