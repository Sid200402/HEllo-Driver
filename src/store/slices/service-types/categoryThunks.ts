import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";

export const fetchCategories = createAsyncThunk(
  "serviceTypes/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/categories/public');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchVehicleTypes = createAsyncThunk(
  "serviceTypes/fetchVehicleTypes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/vehicle-types/public');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);