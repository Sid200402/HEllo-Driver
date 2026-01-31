import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchRidesParams, UpdateRideStatusParams } from "./types";

export const fetchRides = createAsyncThunk(
  "rides/fetchRides",
  async (params: FetchRidesParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`/rides/admin/all?${queryParams}`);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchRideStats = createAsyncThunk(
  "rides/fetchRideStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/rides/stats');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateRideStatus = createAsyncThunk(
  "rides/updateRideStatus",
  async ({ id, status, cancellationReason }: UpdateRideStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/rides/${id}/status`, { status, cancellationReason });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, status, cancellationReason, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);