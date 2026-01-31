import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import { ADMIN_ENDPOINTS } from '@/lib/api/constants';

export const fetchGateways = createAsyncThunk(
  'payment/fetchGateways',
  async (params?: { offset?: number; limit?: number; search?: string }) => {
    const response = await axiosInstance.get(ADMIN_ENDPOINTS.PAYMENT.GATEWAYS, { params });
    return response.data;
  }
);

export const createGateway = createAsyncThunk(
  'payment/createGateway',
  async (data: any) => {
    const response = await axiosInstance.post(ADMIN_ENDPOINTS.PAYMENT.GATEWAYS, data);
    return response.data;
  }
);

export const updateGatewayConfig = createAsyncThunk(
  'payment/updateGatewayConfig',
  async ({ provider, config, isTestMode }: { provider: string; config: any; isTestMode: boolean }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.PAYMENT.GATEWAYS}/config/${provider}?testMode=${isTestMode}`, config);
    return response.data;
  }
);

export const updateGatewayMode = createAsyncThunk(
  'payment/updateGatewayMode',
  async ({ provider, isTestMode }: { provider: string; isTestMode: boolean }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.PAYMENT.GATEWAYS}/mode/${provider}`, { isTestMode });
    return response.data;
  }
);

export const updateGatewayStatus = createAsyncThunk(
  'payment/updateGatewayStatus',
  async ({ provider, status }: { provider: string; status: string }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.PAYMENT.GATEWAYS}/status/${provider}`, { status });
    return response.data;
  }
);

export const getGatewayConfig = createAsyncThunk(
  'payment/getGatewayConfig',
  async ({ provider, isTestMode }: { provider: string; isTestMode: boolean }) => {
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.PAYMENT.GATEWAYS}/config/${provider}?testMode=${isTestMode}`);
    return response.data;
  }
);

export const fetchPayments = createAsyncThunk(
  'payment/fetchPayments',
  async (params?: { offset?: number; limit?: number; paymentStatus?: string; gatewayName?: string }) => {
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.PAYMENT.HISTORY}/list`, { params });
    return response.data;
  }
);

export const fetchPaymentStats = createAsyncThunk(
  'payment/fetchPaymentStats',
  async () => {
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.PAYMENT.HISTORY}/stats`);
    return response.data;
  }
);

export const fetchPaymentSettings = createAsyncThunk(
  'payment/fetchPaymentSettings',
  async () => {
    const response = await axiosInstance.get('/payment-settings');
    return response.data;
  }
);

export const createPaymentSettings = createAsyncThunk(
  'payment/createPaymentSettings',
  async (data: any) => {
    const response = await axiosInstance.post('/payment-settings', data);
    return response.data;
  }
);

export const updatePaymentSettings = createAsyncThunk(
  'payment/updatePaymentSettings',
  async ({ id, data }: { id: string; data: any }) => {
    const response = await axiosInstance.patch(`/payment-settings/${id}`, data);
    return response.data;
  }
);

export const deletePaymentSettings = createAsyncThunk(
  'payment/deletePaymentSettings',
  async (id: string) => {
    const response = await axiosInstance.delete(`/payment-settings/${id}`);
    return { id };
  }
);