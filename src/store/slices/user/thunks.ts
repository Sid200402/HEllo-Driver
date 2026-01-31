import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchUsersParams, UpdateUserStatusParams, UpdateUserDetailsParams, CreateUserParams } from "./types";

export const createUser = createAsyncThunk(
  "user/createUser",
  async (userData: CreateUserParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/accounts/users', userData);

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchUsers = createAsyncThunk(
  "user/fetchUsers",
  async (params: FetchUsersParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`/accounts/users?${queryParams}`);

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

export const fetchUserById = createAsyncThunk(
  "user/fetchUserById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/accounts/users/${id}`);

      // Handle direct response structure (no success field)
      if (response.data && response.data.id) {
        return response.data;
      }
      return rejectWithValue(response.data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateUserStatus = createAsyncThunk(
  "user/updateUserStatus",
  async ({ accountid, status }: UpdateUserStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/users/status/${accountid}`, { status });

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateUserDetails = createAsyncThunk(
  "user/updateUserDetails",
  async ({ accountid, data }: UpdateUserDetailsParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/accounts/users/details/${accountid}`, data);

      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { accountid, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchUserStats = createAsyncThunk(
  "user/fetchUserStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/accounts/users/count');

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