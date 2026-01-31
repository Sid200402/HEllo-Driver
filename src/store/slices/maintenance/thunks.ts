import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import { CreateMaintenanceDto, UpdateMaintenanceConfigDto } from './types';

export const fetchMaintenanceConfig = createAsyncThunk(
  'maintenance/fetchConfig',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/maintenance/config');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateMaintenanceConfig = createAsyncThunk(
  'maintenance/updateConfig',
  async (data: UpdateMaintenanceConfigDto, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put('/maintenance/config', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const enableMaintenance = createAsyncThunk(
  'maintenance/enable',
  async (data: CreateMaintenanceDto, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/maintenance/enable', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const disableMaintenance = createAsyncThunk(
  'maintenance/disable',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/maintenance/disable');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchMaintenanceHistory = createAsyncThunk(
  'maintenance/fetchHistory',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/maintenance/history', { params });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);