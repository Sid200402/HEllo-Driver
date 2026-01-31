import { createSlice } from "@reduxjs/toolkit";
import { SmsState } from "./types";
import { fetchSmsConfig, updateSmsConfig } from "./thunks";

const initialState: SmsState = {
  config: null,
  loading: false,
  error: null,
};

const smsSlice = createSlice({
  name: "sms",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSmsConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSmsConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload;
      })
      .addCase(fetchSmsConfig.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateSmsConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSmsConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload;
      })
      .addCase(updateSmsConfig.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = smsSlice.actions;
export default smsSlice.reducer;