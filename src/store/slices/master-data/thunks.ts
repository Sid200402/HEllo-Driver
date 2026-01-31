import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { 
  FetchMasterDataParams, 
  CreateCategoryParams, 
  CreateVehicleTypeParams, 
  CreateCarCompanyParams,
  UpdateCategoryParams,
  UpdateVehicleTypeParams,
  UpdateCarCompanyParams,
  UpdateStatusParams
} from "./types";

// Categories
export const fetchCategories = createAsyncThunk(
  "masterData/fetchCategories",
  async (params: FetchMasterDataParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, search, status } = params;
      
      const response = await axiosInstance.get('categories/admin', {
        params: {
          offset,
          limit,
          ...(search && { search }),
          ...(status && { status }),
        }
      });
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createCategory = createAsyncThunk(
  "masterData/createCategory",
  async (params: CreateCategoryParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/categories', params);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCategory = createAsyncThunk(
  "masterData/updateCategory",
  async ({ id, name, desc, icon }: UpdateCategoryParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (desc !== undefined) cleanParams.desc = desc;
      if (icon !== undefined) cleanParams.icon = icon;
      
      const response = await axiosInstance.patch(`/categories/${id}`, cleanParams);
      
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCategoryStatus = createAsyncThunk(
  "masterData/updateCategoryStatus",
  async ({ id, status }: UpdateStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/categories/${id}/${status}`);
      
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Vehicle Types
export const fetchVehicleTypes = createAsyncThunk(
  "masterData/fetchVehicleTypes",
  async (params: FetchMasterDataParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, search, status } = params;
      
      const response = await axiosInstance.get('vehicle-types/admin', {
        params: {
          offset,
          limit,
          ...(search && { keyword: search }),
          ...(status && { status }),
        }
      });
      
      // Check for server errors
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createVehicleType = createAsyncThunk(
  "masterData/createVehicleType",
  async (params: CreateVehicleTypeParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/vehicle-types', params);
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateVehicleType = createAsyncThunk(
  "masterData/updateVehicleType",
  async ({ id, name, icon, minSeats, maxSeats, description }: UpdateVehicleTypeParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (icon !== undefined) cleanParams.icon = icon;
      if (minSeats !== undefined) cleanParams.minSeats = minSeats;
      if (maxSeats !== undefined) cleanParams.maxSeats = maxSeats;
      if (description !== undefined) cleanParams.description = description;
      
      const response = await axiosInstance.patch(`/vehicle-types/${id}`, cleanParams);
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateVehicleTypeStatus = createAsyncThunk(
  "masterData/updateVehicleTypeStatus",
  async ({ id, status }: UpdateStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/vehicle-types/${id}/${status}`);
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Car Companies
export const fetchCarCompanies = createAsyncThunk(
  "masterData/fetchCarCompanies",
  async (params: FetchMasterDataParams = {}, { rejectWithValue }) => {
    try {
      const { offset = 0, limit = 10, search, status } = params;
      
      const response = await axiosInstance.get('car-company', {
        params: {
          offset,
          limit,
          ...(search && { search }),
          ...(status && { status }),
        }
      });
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createCarCompany = createAsyncThunk(
  "masterData/createCarCompany",
  async (params: CreateCarCompanyParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/car-company', params);
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCarCompany = createAsyncThunk(
  "masterData/updateCarCompany",
  async ({ id, name, description, logo }: UpdateCarCompanyParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (description !== undefined) cleanParams.description = description;
      if (logo !== undefined) cleanParams.logo = logo;
      
      const response = await axiosInstance.patch(`/car-company/${id}`, cleanParams);
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCarCompanyStatus = createAsyncThunk(
  "masterData/updateCarCompanyStatus",
  async ({ id, status }: UpdateStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/car-company/${id}/status`, { status });
      
      if (response.status >= 400) {
        return rejectWithValue({ message: `Server error: ${response.status}` });
      }
      
      return { id, status, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);