import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchPagesParams, CreatePageParams, UpdatePageParams, UpdatePageStatusParams } from "./types";

export const fetchPages = createAsyncThunk(
  "pages/fetchPages",
  async (params: FetchPagesParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, search, status, pageType } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(search && { search }),
        ...(status && { status }),
        ...(pageType && { pageType }),
      });

      const response = await axiosInstance.get(`/pages/list?${queryParams}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createPage = createAsyncThunk(
  "pages/createPage",
  async (params: CreatePageParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/pages', params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updatePage = createAsyncThunk(
  "pages/updatePage",
  async ({ id, ...params }: UpdatePageParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/pages/${id}`, params);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updatePageStatus = createAsyncThunk(
  "pages/updatePageStatus",
  async ({ id, status }: UpdatePageStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/pages/${id}/${status}`);
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchPageById = createAsyncThunk(
  "pages/fetchPageById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/pages/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const deletePage = createAsyncThunk(
  "pages/deletePage",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/pages/${id}`);
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);