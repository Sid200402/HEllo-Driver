import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/api/axios";
import { 
  FetchLocationsParams, 
  CreateCountryParams, 
  CreateStateParams, 
  CreateCityParams,
  UpdateCountryParams,
  UpdateStateParams,
  UpdateCityParams,
  UpdateLocationStatusParams 
} from "./types";

// Countries
export const fetchCountries = createAsyncThunk(
  "locations/fetchCountries",
  async (params: FetchLocationsParams = {}, { rejectWithValue }) => {
    try {
      const { page, limit = 10, offset, keyword, status } = params;
      
      // Calculate offset from page if page is provided, otherwise use offset directly
      const actualOffset = page ? (page - 1) * limit : (offset || 0);
      
      const queryParams = new URLSearchParams({
        offset: actualOffset.toString(),
        limit: limit.toString(),
        ...(keyword && { search: keyword }),
      });

      // Add status parameters
      if (status?.length) {
        if (status.length === 1) {
          queryParams.append('status', status[0]);
        } else {
          status.forEach(s => queryParams.append('status[]', s));
        }
      }

      const response = await axiosInstance.get(`/countries?${queryParams}`);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createCountry = createAsyncThunk(
  "locations/createCountry",
  async (params: CreateCountryParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/countries', params);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCountry = createAsyncThunk(
  "locations/updateCountry",
  async ({ id, name, code }: UpdateCountryParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (code !== undefined) cleanParams.code = code;
      
      const response = await axiosInstance.patch(`/countries/${id}`, cleanParams);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCountryStatus = createAsyncThunk(
  "locations/updateCountryStatus",
  async ({ id, status }: UpdateLocationStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/countries/${id}/${status}`);
      
      return { id, status };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// States
export const fetchStates = createAsyncThunk(
  "locations/fetchStates",
  async (params: FetchLocationsParams = {}, { rejectWithValue }) => {
    try {
      const { page, limit = 10, offset, keyword, status, countryId } = params;
      
      // Calculate offset from page if page is provided, otherwise use offset directly
      const actualOffset = page ? (page - 1) * limit : (offset || 0);
      
      const queryParams = new URLSearchParams({
        offset: actualOffset.toString(),
        limit: limit.toString(),
        ...(keyword && { search: keyword }),
      });

      // Add status parameters
      if (status?.length) {
        if (status.length === 1) {
          queryParams.append('status', status[0]);
        } else {
          status.forEach(s => queryParams.append('status[]', s));
        }
      }
      
      // Add countryId parameter
      if (countryId?.length) {
        queryParams.append('countryId', countryId[0]);
      }

      const response = await axiosInstance.get(`/states?${queryParams}`);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createState = createAsyncThunk(
  "locations/createState",
  async (params: CreateStateParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/states', params);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateState = createAsyncThunk(
  "locations/updateState",
  async ({ id, name, code, countryId }: UpdateStateParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (code !== undefined) cleanParams.code = code;
      if (countryId !== undefined) cleanParams.countryId = countryId;
      
      const response = await axiosInstance.patch(`/states/${id}`, cleanParams);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateStateStatus = createAsyncThunk(
  "locations/updateStateStatus",
  async ({ id, status }: UpdateLocationStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/states/${id}/${status}`);
      
      return { id, status };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Cities
export const fetchCities = createAsyncThunk(
  "locations/fetchCities",
  async (params: FetchLocationsParams = {}, { rejectWithValue }) => {
    try {
      const { page, limit = 10, offset, keyword, status, countryId, stateId } = params;
      
      // Calculate offset from page if page is provided, otherwise use offset directly
      const actualOffset = page ? (page - 1) * limit : (offset || 0);
      
      const queryParams = new URLSearchParams({
        limit: limit.toString(),
        offset: actualOffset.toString(),
        ...(keyword && { search: keyword }),
      });

      // Add status parameters
      if (status?.length) {
        if (status.length === 1) {
          queryParams.append('status', status[0]);
        } else {
          status.forEach(s => queryParams.append('status[]', s));
        }
      }
      
      // Add countryId parameter
      if (countryId?.length) {
        queryParams.append('countryId', countryId[0]);
      }
      
      // Add stateId parameter
      if (stateId?.length) {
        queryParams.append('stateId', stateId[0]);
      }

      const response = await axiosInstance.get(`/cities?${queryParams}`);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const createCity = createAsyncThunk(
  "locations/createCity",
  async (params: CreateCityParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/cities', params);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCity = createAsyncThunk(
  "locations/updateCity",
  async ({ id, name, code, stateId, countryId }: UpdateCityParams, { rejectWithValue }) => {
    try {
      const cleanParams: any = {};
      if (name !== undefined) cleanParams.name = name;
      if (code !== undefined) cleanParams.code = code;
      if (stateId !== undefined) cleanParams.stateId = stateId;
      if (countryId !== undefined) cleanParams.countryId = countryId;
      
      const response = await axiosInstance.patch(`/cities/${id}`, cleanParams);
      
      if (!response.data.success) {
        return rejectWithValue(response.data);
      }
      return { id, ...response.data };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const updateCityStatus = createAsyncThunk(
  "locations/updateCityStatus",
  async ({ id, status }: UpdateLocationStatusParams, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/cities/${id}/${status}`);
      
      return { id, status };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Delete operations
export const deleteCountry = createAsyncThunk(
  "locations/deleteCountry",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/countries/${id}`);
      return { id, status: 'DELETED' };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const deleteState = createAsyncThunk(
  "locations/deleteState",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/states/${id}`);
      return { id, status: 'DELETED' };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

export const deleteCity = createAsyncThunk(
  "locations/deleteCity",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/cities/${id}`);
      return { id, status: 'DELETED' };
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);