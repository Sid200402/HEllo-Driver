import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import { ADMIN_ENDPOINTS } from '@/lib/api/constants';
import { Currency, DistanceUnit, TemperatureUnit, UpdateGlobalParameterDto } from './types';

export const fetchGlobalParameters = createAsyncThunk(
  'globalParameters/fetch',
  async () => {
    const response = await axiosInstance.get(ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS);
    return response.data;
  }
);

export const updateGlobalParameters = createAsyncThunk(
  'globalParameters/update',
  async (data: UpdateGlobalParameterDto, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCurrency = createAsyncThunk(
  'globalParameters/updateCurrency',
  async (currency: Currency) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS}/currency`, { currency });
    return response.data;
  }
);

export const updateDistanceUnit = createAsyncThunk(
  'globalParameters/updateDistanceUnit',
  async (unit: DistanceUnit) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS}/distance-unit`, { unit });
    return response.data;
  }
);

export const updateTemperatureUnit = createAsyncThunk(
  'globalParameters/updateTemperatureUnit',
  async (unit: TemperatureUnit) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.MOBILE_WEB.GLOBAL_PARAMETERS}/temperature-unit`, { unit });
    return response.data;
  }
);