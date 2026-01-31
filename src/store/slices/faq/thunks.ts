import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchFaqsParams, CreateFaqParams, UpdateFaqParams, UpdateFaqStatusParams } from "./types";

export const fetchFaqs = createAsyncThunk(
  "faq/fetchFaqs",
  async (params: FetchFaqsParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, search, categoryId, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(search && { search }),
        ...(categoryId && { categoryId }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`/faq/admin?${queryParams}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createFaq = createAsyncThunk(
  "faq/createFaq",
  async (params: CreateFaqParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/faq/admin', params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateFaq = createAsyncThunk(
  "faq/updateFaq",
  async ({ id, ...params }: UpdateFaqParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/faq/admin/${id}`, params);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateFaqStatus = createAsyncThunk(
  "faq/updateFaqStatus",
  async ({ id, status }: UpdateFaqStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/faq/admin/${id}/${status}`);
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchFaqById = createAsyncThunk(
  "faq/fetchFaqById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/faq/admin/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const softDeleteFaq = createAsyncThunk(
  "faq/softDeleteFaq",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/faq/admin/${id}/soft`);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const hardDeleteFaq = createAsyncThunk(
  "faq/hardDeleteFaq",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/faq/admin/${id}/hard`);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);