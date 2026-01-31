import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { CreatePromoCodeParams } from "./types";

export const fetchPromoCodes = createAsyncThunk(
  "promoCodes/fetchPromoCodes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/promo-codes');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchPromoStats = createAsyncThunk(
  "promoCodes/fetchPromoStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/promo-codes/stats');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchRedemptions = createAsyncThunk(
  "promoCodes/fetchRedemptions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/promo-codes/redemptions');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createPromoCode = createAsyncThunk(
  "promoCodes/createPromoCode",
  async (params: CreatePromoCodeParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/promo-codes', params);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);