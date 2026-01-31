import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchDriversParams, UpdateDriverStatusParams, UpdateDriverDetailsParams, UpdateDriverDetailsDto, CreateDriverParams } from "./types";

export const fetchDrivers = createAsyncThunk(
  "driver/fetchDrivers",
  async (params: FetchDriversParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`/accounts/drivers?${queryParams}`);
      
      // Handle response structure: { result: [...], count: number }
      if (response.data && response.data.result) {
        return response.data;
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchDriverById = createAsyncThunk(
  "driver/fetchDriverById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/accounts/drivers/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchDriverStats = createAsyncThunk(
  "driver/fetchDriverStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/accounts/drivers/count');
      
      // Handle direct response structure (no success field)
      if (response.data && typeof response.data === 'object') {
        return response.data;
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateDriverActiveStatus = createAsyncThunk(
  "driver/updateDriverActiveStatus",
  async ({ accountid, activeStatus }: { accountid: string; activeStatus: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK' }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/drivers/active-status/${accountid}`, { activeStatus });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, activeStatus, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateDriverStatus = createAsyncThunk(
  "driver/updateDriverStatus",
  async ({ accountid, status }: { accountid: string; status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED' }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/drivers/status/${accountid}`, { status });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateDriverVerified = createAsyncThunk(
  "driver/updateDriverVerified",
  async ({ accountid, isVerified }: { accountid: string; isVerified: boolean }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/drivers/verified/${accountid}`, { isVerified });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, isVerified, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateDriverDetails = createAsyncThunk(
  "driver/updateDriverDetails",
  async ({ accountid, data }: { accountid: string; data: UpdateDriverDetailsDto }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/drivers/details/${accountid}`, data);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createDriver = createAsyncThunk(
  "driver/createDriver",
  async (driverData: CreateDriverParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/accounts/driver', driverData);
      
      // Handle both success and error responses
      if (response.data.success === false) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue({ message: error.message });
    }
  }
);