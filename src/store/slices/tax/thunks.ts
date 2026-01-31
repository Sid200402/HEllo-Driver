import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchTaxesParams, CreateTaxParams, UpdateTaxParams, UpdateTaxStatusParams } from "./types";

export const fetchTaxes = createAsyncThunk(
  "tax/fetchTaxes",
  async (params: FetchTaxesParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status?.length && { status: status.join(',') }),
      });

      const response = await axiosInstance.get(`tax-master?${queryParams}`);

      // Handle direct response structure with data field
      if (response.data && response.data.data) {
        return { result: response.data.data, count: response.data.count };
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchTaxStats = createAsyncThunk(
  "tax/fetchTaxStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('tax-master/stats');

      // Handle direct response structure with data field
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createTax = createAsyncThunk(
  "tax/createTax",
  async (params: CreateTaxParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('tax-master', params);

      // Handle direct response structure with data field
      if (response.data && response.data.data) {
        return response.data;
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateTax = createAsyncThunk(
  "tax/updateTax",
  async ({ id, name, percentage, description }: UpdateTaxParams, { rejectWithValue }) => {
    try {
      // Only send allowed fields
      const updateData: any = {};
      if (name !== undefined) updateData.name = name;
      if (percentage !== undefined) updateData.percentage = percentage;
      if (description !== undefined) updateData.description = description;

      const response = await axiosInstance.patch(`tax-master/${id}`, updateData);

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, data: response.data.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateTaxStatus = createAsyncThunk(
  "tax/updateTaxStatus",
  async ({ id, status }: UpdateTaxStatusParams, { rejectWithValue }) => {
    try {
      // Based on API spec, status should be a path parameter
      const response = await axiosInstance.patch(`tax-master/status/${id}/${status}`);

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, status };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchTaxById = createAsyncThunk(
  "tax/fetchTaxById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`tax-master/${id}`);

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);