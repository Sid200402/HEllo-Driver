import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { FetchApplicationsParams, UpdateApplicationStatusParams } from "./types";
import { ADMIN_ENDPOINTS } from "../../../lib/api/constants";

export const fetchApplications = createAsyncThunk(
  "application/fetchApplications",
  async (params: FetchApplicationsParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, keyword, status } = params;
      const queryParams = new URLSearchParams({
        offset: offset.toString(),
        limit: limit.toString(),
        ...(keyword && { keyword }),
        ...(status && { status }),
      });

      const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.APPLICATIONS.GET_ALL}?${queryParams}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchApplicationById = createAsyncThunk(
  "application/fetchApplicationById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.APPLICATIONS.GET_ALL}/${id}`);
      
      // Return the response data directly since API returns application data on success
      return { result: response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const fetchApplicationStats = createAsyncThunk(
  "application/fetchApplicationStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.APPLICATIONS.STATS);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateApplicationStatus = createAsyncThunk(
  "application/updateApplicationStatus",
  async ({ id, status, remarks }: UpdateApplicationStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.APPLICATIONS.UPDATE_STATUS}/${id}`, { status, remarks });
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, status, remarks, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateDocumentStatus = createAsyncThunk(
  "application/updateDocumentStatus",
  async ({ documentId, verificationStatus, rejectionReason }: { documentId: string; verificationStatus: 'ACTIVE' | 'REJECTED'; rejectionReason?: string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.APPLICATIONS.UPDATE_DOCUMENT_STATUS}/${documentId}`, { verificationStatus, rejectionReason });
      return { documentId, verificationStatus, rejectionReason, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);