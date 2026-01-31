import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/api/axios';
import { ADMIN_ENDPOINTS } from '@/lib/api/constants';
import { CreateZoneDto, UpdateZoneDto, ZoneStatus } from './types';

export const fetchZoneStats = createAsyncThunk(
  'zones/fetchZoneStats',
  async () => {
    const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.ZONES.GET_ALL}/stats`);
    return response.data;
  }
);

export const fetchZones = createAsyncThunk(
  'zones/fetchZones',
  async (params?: { 
    search?: string;
    name?: string;
    code?: string;
    city?: string;
    status?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await axiosInstance.get(ADMIN_ENDPOINTS.ZONES.GET_ALL, { params });
    return response.data;
  }
);

export const createZone = createAsyncThunk(
  'zones/createZone',
  async (data: CreateZoneDto) => {
    const response = await axiosInstance.post('/zones', data);
    return response.data;
  }
);

export const updateZone = createAsyncThunk(
  'zones/updateZone',
  async ({ id, data }: { id: string; data: UpdateZoneDto }) => {
    const response = await axiosInstance.put(`/zones/${id}`, data);
    return response.data;
  }
);

export const updateZoneStatus = createAsyncThunk(
  'zones/updateZoneStatus',
  async ({ id, status }: { id: string; status: ZoneStatus }) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.ZONES.UPDATE}/${id}/status`, { status });
    return response.data;
  }
);

export const deleteZone = createAsyncThunk(
  'zones/deleteZone',
  async ({ id, hard = false }: { id: string; hard?: boolean }) => {
    const response = await axiosInstance.delete(`${ADMIN_ENDPOINTS.ZONES.DELETE}/${id}${hard ? '?hard=true' : ''}`);
    return { id, hard };
  }
);

export const activateZone = createAsyncThunk(
  'zones/activateZone',
  async (id: string) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.ZONES.ACTIVATE}/${id}/activate`);
    return response.data;
  }
);

export const deactivateZone = createAsyncThunk(
  'zones/deactivateZone',
  async (id: string) => {
    const response = await axiosInstance.patch(`${ADMIN_ENDPOINTS.ZONES.DEACTIVATE}/${id}/deactivate`);
    return response.data;
  }
);