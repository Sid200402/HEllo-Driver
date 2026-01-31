import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchFaqCategoriesParams, CreateFaqCategoryParams, UpdateFaqCategoryParams, UpdateFaqCategoryStatusParams } from "./types";

export const fetchFaqCategories = createAsyncThunk(
  "faqCategories/fetchFaqCategories",
  async (params: FetchFaqCategoriesParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`/faq-categories/admin?${queryParams}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createFaqCategory = createAsyncThunk(
  "faqCategories/createFaqCategory",
  async (params: CreateFaqCategoryParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/faq-categories/admin', params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateFaqCategory = createAsyncThunk(
  "faqCategories/updateFaqCategory",
  async ({ id, ...params }: UpdateFaqCategoryParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/faq-categories/admin/${id}`, params);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateFaqCategoryStatus = createAsyncThunk(
  "faqCategories/updateFaqCategoryStatus",
  async ({ id, status }: UpdateFaqCategoryStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/faq-categories/admin/${id}/${status}`);
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchFaqCategoryById = createAsyncThunk(
  "faqCategories/fetchFaqCategoryById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/faq-categories/admin/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);