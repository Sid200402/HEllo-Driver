import { createAsyncThunk } from '@reduxjs/toolkit';
import { timeZoneAPI } from '@/lib/api/services';
import { CreateTimeZoneDto, UpdateTimeZoneDto, QueryTimeZoneDto } from './types';

export const fetchTimeZones = createAsyncThunk(
  'timeZones/fetchTimeZones',
  async (params?: QueryTimeZoneDto, { rejectWithValue }) => {
    try {
      const response = await timeZoneAPI.getAll(params);
      return response.data.data?.data || response.data.data || [];
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch time zones');
    }
  }
);

export const createTimeZone = createAsyncThunk(
  'timeZones/createTimeZone',
  async (data: CreateTimeZoneDto, { rejectWithValue }) => {
    try {
      const response = await timeZoneAPI.create(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create time zone');
    }
  }
);

export const updateTimeZone = createAsyncThunk(
  'timeZones/updateTimeZone',
  async ({ id, data }: { id: string; data: UpdateTimeZoneDto }, { rejectWithValue }) => {
    try {
      const response = await timeZoneAPI.update(id, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update time zone');
    }
  }
);

export const updateTimeZoneStatus = createAsyncThunk(
  'timeZones/updateTimeZoneStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try {
      const response = await timeZoneAPI.updateStatus(id, status);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update time zone status');
    }
  }
);