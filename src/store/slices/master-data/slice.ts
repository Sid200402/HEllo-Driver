import { createSlice } from "@reduxjs/toolkit";
import { MasterDataState } from "./types";
import { 
  fetchCategories, 
  fetchVehicleTypes, 
  fetchCarCompanies,
  createCategory,
  createVehicleType,
  createCarCompany,
  updateCategory,
  updateVehicleType,
  updateCarCompany,
  updateCategoryStatus,
  updateVehicleTypeStatus,
  updateCarCompanyStatus
} from "./thunks";

const initialState: MasterDataState = {
  categories: [],
  vehicleTypes: [],
  carCompanies: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const masterDataSlice = createSlice({
  name: "masterData",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.result || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch categories";
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.categories.unshift(action.payload.data);
        }
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.categories.findIndex(item => item.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.categories[index] = { ...state.categories[index], ...action.payload.data };
        }
      })
      .addCase(updateCategoryStatus.fulfilled, (state, action) => {
        const index = state.categories.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.categories[index].status = action.payload.status;
        }
      })
      // Vehicle Types
      .addCase(fetchVehicleTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVehicleTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicleTypes = action.payload.result || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchVehicleTypes.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch vehicle types";
      })
      .addCase(createVehicleType.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.vehicleTypes.unshift(action.payload.data);
        }
      })
      .addCase(updateVehicleType.fulfilled, (state, action) => {
        const index = state.vehicleTypes.findIndex(item => item.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.vehicleTypes[index] = { ...state.vehicleTypes[index], ...action.payload.data };
        }
      })
      .addCase(updateVehicleTypeStatus.fulfilled, (state, action) => {
        const index = state.vehicleTypes.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.vehicleTypes[index].status = action.payload.status;
        }
      })
      // Car Companies
      .addCase(fetchCarCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCarCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.carCompanies = action.payload.result || [];
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchCarCompanies.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch car companies";
      })
      .addCase(createCarCompany.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.carCompanies.unshift(action.payload.data);
        }
      })
      .addCase(updateCarCompany.fulfilled, (state, action) => {
        const index = state.carCompanies.findIndex(item => item.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.carCompanies[index] = { ...state.carCompanies[index], ...action.payload.data };
        }
      })
      .addCase(updateCarCompanyStatus.fulfilled, (state, action) => {
        const index = state.carCompanies.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.carCompanies[index].status = action.payload.status;
        }
      });
  },
});

export const { clearError } = masterDataSlice.actions;
export default masterDataSlice.reducer;