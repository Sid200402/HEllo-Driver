import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchServiceTypesParams, CreateServiceTypeParams, UpdateServiceTypeParams, UpdateServiceTypeStatusParams } from "./types";

export const fetchServiceTypes = createAsyncThunk(
  "serviceTypes/fetchServiceTypes",
  async (params: FetchServiceTypesParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status, availability } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status?.length && { status: status.join(',') }),
        ...(availability?.length && { availability: availability.join(',') }),
      });

      const response = await axiosInstance.get(`/service-types/user?${queryParams}`);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchServiceTypeStats = createAsyncThunk(
  "serviceTypes/fetchServiceTypeStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/service-types/pricing');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createServiceType = createAsyncThunk(
  "serviceTypes/createServiceType",
  async (params: CreateServiceTypeParams, { rejectWithValue }) => {
    try {
      const { name, description, icon, baseFare, dayStartTime, nightStartTime, oneWayMultiplier, twoWayMultiplier, availability, cityIds } = params;
      const cleanParams: any = { name, description, icon, baseFare, dayStartTime, nightStartTime, oneWayMultiplier, twoWayMultiplier, availability };
      if (availability === 'SPECIFIC_CITIES' && cityIds) {
        cleanParams.cityIds = cityIds;
      }
      const response = await axiosInstance.post('/service-types/admin', cleanParams);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateServiceType = createAsyncThunk(
  "serviceTypes/updateServiceType",
  async ({ id, name, description, icon, baseFare, dayStartTime, nightStartTime, oneWayMultiplier, twoWayMultiplier, availability, cityIds }: UpdateServiceTypeParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (description !== undefined) cleanParams.description = description;
      if (icon !== undefined) cleanParams.icon = icon;
      if (baseFare !== undefined) cleanParams.baseFare = baseFare;
      if (dayStartTime !== undefined) cleanParams.dayStartTime = dayStartTime;
      if (nightStartTime !== undefined) cleanParams.nightStartTime = nightStartTime;
      if (oneWayMultiplier !== undefined) cleanParams.oneWayMultiplier = oneWayMultiplier;
      if (twoWayMultiplier !== undefined) cleanParams.twoWayMultiplier = twoWayMultiplier;
      if (availability !== undefined) {
        cleanParams.availability = availability;
        if (availability === 'SPECIFIC_CITIES' && cityIds) {
          cleanParams.cityIds = cityIds;
        }
      }
      
      const response = await axiosInstance.patch(`/service-types/admin/${id}`, cleanParams);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateServiceTypeStatus = createAsyncThunk(
  "serviceTypes/updateServiceTypeStatus",
  async ({ id, status }: UpdateServiceTypeStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/service-types/admin/${id}/status`, { status });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchServiceTypeById = createAsyncThunk(
  "serviceTypes/fetchServiceTypeById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/service-types/admin/${id}`);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "serviceTypes/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/categories');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchCities = createAsyncThunk(
  "serviceTypes/fetchCities",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/cities/user');
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);