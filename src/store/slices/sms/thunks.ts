import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { UpdateSmsConfigDto } from "./types";

export const fetchSmsConfig = createAsyncThunk(
  "sms/fetchConfig",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/sms-config');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateSmsConfig = createAsyncThunk(
  "sms/updateConfig",
  async (data: UpdateSmsConfigDto, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch('/sms-config', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);