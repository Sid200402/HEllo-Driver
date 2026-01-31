import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import { ADMIN_ENDPOINTS } from '@/lib/api/constants';
import { UpdateEmailConfigDto, UpdateEmailTemplateDto } from './types';

export const fetchEmailConfig = createAsyncThunk(
  'email/fetchConfig',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.EMAIL.CONFIG);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateEmailConfig = createAsyncThunk(
  'email/updateConfig',
  async (data: UpdateEmailConfigDto, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(ADMIN_ENDPOINTS.EMAIL.CONFIG, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const sendTestEmail = createAsyncThunk(
  'email/sendTest',
  async (testEmail: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/email/test', { testEmail });
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: 'Network error' });
    }
  }
);

export const sendTemplateTest = createAsyncThunk(
  'email/sendTemplateTest',
  async ({ templateId, testEmail }: { templateId: string; testEmail: string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/email/send', {
        to: testEmail,
        subject: 'Test Email',
        html: `<p>This is a test email for template ID: ${templateId}</p>`
      });
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: 'Network error' });
    }
  }
);

export const fetchEmailTemplates = createAsyncThunk(
  'email/fetchTemplates',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.EMAIL.TEMPLATES, { params });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateEmailTemplate = createAsyncThunk(
  'email/updateTemplate',
  async ({ id, data }: { id: string; data: UpdateEmailTemplateDto }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.EMAIL.TEMPLATES}/${id}`, data);
      return { id, data: response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);