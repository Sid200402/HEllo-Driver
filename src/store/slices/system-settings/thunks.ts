import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import type { SystemSetting, UpdateSystemSettingDto } from './types';

export const fetchSystemSettings = createAsyncThunk(
  'systemSettings/fetchSystemSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get<SystemSetting>('/settings/system');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch system settings');
    }
  }
);

export const updateSystemSettings = createAsyncThunk(
  'systemSettings/updateSystemSettings',
  async (data: UpdateSystemSettingDto, { rejectWithValue }) => {
    try {
      await axiosInstance.patch('/settings/system/update', data);
      const response = await axiosInstance.get<SystemSetting>('/settings/system');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update system settings');
    }
  }
);