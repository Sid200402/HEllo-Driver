import { createSlice } from "@reduxjs/toolkit";
import { FaqState } from "./types";
import { fetchFaqs, createFaq, updateFaq, updateFaqStatus, fetchFaqById, softDeleteFaq, hardDeleteFaq } from "./thunks";

const initialState: FaqState = {
  faqs: [],
  selectedFaq: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const faqSlice = createSlice({
  name: "faq",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedFaq: (state) => {
      state.selectedFaq = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFaqs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.loading = false;
        const rawData = action.payload.data?.data || action.payload.data || action.payload;
        const mappedData = Array.isArray(rawData) ? rawData.map(item => ({
          id: item.faq_id,
          question: item.faq_question,
          answer: item.faq_answer,
          categoryId: item.faq_categoryId,
          status: item.faq_status,
          createdAt: item.faq_createdAt,
          updatedAt: item.faq_updatedAt,
          order: 0,
          category: {
            id: item.category_id,
            name: item.category_name
          }
        })) : [];
        state.faqs = mappedData;
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.data?.count || action.payload.count || 0,
          totalPages: Math.ceil((action.payload.data?.count || action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchFaqs.rejected, (state, action) => {
        state.loading = false;
        state.faqs = [];
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch FAQs";
      })
      .addCase(createFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createFaq.fulfilled, (state, action) => {
        state.loading = false;
        const newFaq = action.payload.data || action.payload;
        if (newFaq && Array.isArray(state.faqs)) {
          state.faqs.unshift(newFaq);
        }
      })
      .addCase(createFaq.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to create FAQ";
      })
      .addCase(updateFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFaq.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.faqs.findIndex(faq => faq.id === action.payload.id);
        const updatedData = action.payload.data || action.payload;
        if (index !== -1 && updatedData) {
          state.faqs[index] = { ...state.faqs[index], ...updatedData };
        }
      })
      .addCase(updateFaq.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update FAQ";
      })
      .addCase(updateFaqStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFaqStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.faqs.findIndex(faq => faq.id === action.payload.id);
        if (index !== -1) {
          state.faqs[index].status = action.payload.status;
        }
      })
      .addCase(updateFaqStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to update FAQ status";
      })
      .addCase(fetchFaqById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedFaq = action.payload.data || action.payload || null;
      })
      .addCase(fetchFaqById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to fetch FAQ details";
      })
      .addCase(softDeleteFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(softDeleteFaq.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.faqs.findIndex(faq => faq.id === action.payload.id);
        if (index !== -1) {
          state.faqs[index].status = 'DELETED';
        }
      })
      .addCase(softDeleteFaq.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to soft delete FAQ";
      })
      .addCase(hardDeleteFaq.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(hardDeleteFaq.fulfilled, (state, action) => {
        state.loading = false;
        state.faqs = state.faqs.filter(faq => faq.id !== action.payload.id);
      })
      .addCase(hardDeleteFaq.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || "Failed to hard delete FAQ";
      });
  },
});

export const { clearError, clearSelectedFaq } = faqSlice.actions;
export default faqSlice.reducer;