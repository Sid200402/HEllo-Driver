import { createSlice } from '@reduxjs/toolkit';
import { EmailState } from './types';
import * as thunks from './thunks';

const initialState: EmailState = {
  config: null,
  templates: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const emailSlice = createSlice({
  name: 'email',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(thunks.fetchEmailConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchEmailConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload.data?.data || action.payload.data;
      })
      .addCase(thunks.fetchEmailConfig.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to fetch email config';
      })
      .addCase(thunks.updateEmailConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.updateEmailConfig.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.data && state.config) {
          Object.assign(state.config, action.payload.data);
        }
      })
      .addCase(thunks.updateEmailConfig.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to update email config';
      })
      .addCase(thunks.fetchEmailTemplates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(thunks.fetchEmailTemplates.fulfilled, (state, action) => {
        state.loading = false;
        state.templates = action.payload.data || [];
        if (action.payload.total) {
          state.pagination.total = action.payload.total;
        }
      })
      .addCase(thunks.fetchEmailTemplates.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || 'Failed to fetch email templates';
      });
  },
});

export const { clearError } = emailSlice.actions;
export default emailSlice.reducer;