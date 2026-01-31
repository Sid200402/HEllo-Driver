import { createSlice } from "@reduxjs/toolkit";
import { LocationsState } from "./types";
import {
  fetchCountries,
  fetchStates,
  fetchCities,
  createCountry,
  createState,
  createCity,
  updateCountry,
  updateState,
  updateCity,
  updateCountryStatus,
  updateStateStatus,
  updateCityStatus,
  deleteCountry,
  deleteState,
  deleteCity
} from "./thunks";

const initialState: LocationsState = {
  countries: [],
  states: [],
  cities: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    offset: 0,
  },
  countriesPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    offset: 0,
  },
  statesPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    offset: 0,
  },
  citiesPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    offset: 0,
  },
  zoneDropdownPagination: {
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 0,
    offset: 0,
  },
};

const locationsSlice = createSlice({
  name: "locations",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCities: (state) => {
      state.cities = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Countries
      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload.result || [];
        const currentPage = action.meta.arg?.page || 1;
        const limit = action.meta.arg?.limit || 10;
        const offset = (currentPage - 1) * limit;
        state.countriesPagination = {
          page: currentPage,
          offset: offset,
          limit: limit,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / limit),
        };
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch countries";
      })
      .addCase(createCountry.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.countries.unshift(action.payload.data);
        }
      })
      .addCase(updateCountry.fulfilled, (state, action) => {
        const index = state.countries.findIndex(country => country.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.countries[index] = { ...state.countries[index], ...action.payload.data };
        }
      })
      .addCase(updateCountryStatus.fulfilled, (state, action) => {
        const index = state.countries.findIndex(country => country.id === action.payload.id);
        if (index !== -1) {
          state.countries[index].status = action.payload.status;
        }
      })
      // States
      .addCase(fetchStates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStates.fulfilled, (state, action) => {
        state.loading = false;
        const newStates = action.payload.result || [];
        const currentPage = action.meta.arg?.page || 1;
        const limit = action.meta.arg?.limit || 10;
        const offset = (currentPage - 1) * limit;
        
        // If filtering by countryId, replace states, otherwise merge
        if (action.meta.arg?.countryId) {
          state.states = newStates;
        } else {
          state.states = newStates;
        }
        
        state.statesPagination = {
          page: currentPage,
          offset: offset,
          limit: limit,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / limit),
        };
      })
      .addCase(fetchStates.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch states";
      })
      .addCase(createState.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.states.unshift(action.payload.data);
        }
      })
      .addCase(updateState.fulfilled, (state, action) => {
        const index = state.states.findIndex(state => state.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.states[index] = { ...state.states[index], ...action.payload.data };
        }
      })
      .addCase(updateStateStatus.fulfilled, (state, action) => {
        const index = state.states.findIndex(state => state.id === action.payload.id);
        if (index !== -1) {
          state.states[index].status = action.payload.status;
        }
      })
      // Cities
      .addCase(fetchCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loading = false;
        const newCities = action.payload.result || [];
        const totalCount = action.payload.count || 0;
        const currentOffset = action.meta.arg?.offset || 0;
        const currentPage = action.meta.arg?.page || 1;
        const limit = action.meta.arg?.limit || 5;
        const isZoneDropdown = limit === 5 && !action.meta.arg?.page;
        
        // If offset is 0, replace cities, otherwise append
        if (currentOffset === 0) {
          state.cities = newCities;
        } else {
          state.cities = [...state.cities, ...newCities];
        }
        
        // Update appropriate pagination based on call type
        if (action.meta.arg?.page) {
          // Page-based pagination (from Locations page)
          state.citiesPagination = {
            page: currentPage,
            offset: (currentPage - 1) * limit,
            limit: limit,
            total: totalCount,
            totalPages: Math.ceil(totalCount / limit),
          };
        } else if (isZoneDropdown) {
          // Zone dropdown pagination (offset-based with limit 5)
          state.zoneDropdownPagination = {
            page: Math.floor(currentOffset / limit) + 1,
            offset: currentOffset,
            limit: limit,
            total: totalCount,
            totalPages: Math.ceil(totalCount / limit),
          };
        }
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch cities";
      })
      .addCase(createCity.fulfilled, (state, action) => {
        if (action.payload.data) {
          state.cities.unshift(action.payload.data);
        }
      })
      .addCase(updateCity.fulfilled, (state, action) => {
        const index = state.cities.findIndex(city => city.id === action.payload.id);
        if (index !== -1 && action.payload.data) {
          state.cities[index] = { ...state.cities[index], ...action.payload.data };
        }
      })
      .addCase(updateCityStatus.fulfilled, (state, action) => {
        const index = state.cities.findIndex(city => city.id === action.payload.id);
        if (index !== -1) {
          state.cities[index].status = action.payload.status;
        }
      })
      // Delete operations
      .addCase(deleteCountry.fulfilled, (state, action) => {
        const index = state.countries.findIndex(country => country.id === action.payload.id);
        if (index !== -1) {
          state.countries[index].status = 'DELETED';
        }
      })
      .addCase(deleteState.fulfilled, (state, action) => {
        const index = state.states.findIndex(state => state.id === action.payload.id);
        if (index !== -1) {
          state.states[index].status = 'DELETED';
        }
      })
      .addCase(deleteCity.fulfilled, (state, action) => {
        const index = state.cities.findIndex(city => city.id === action.payload.id);
        if (index !== -1) {
          state.cities[index].status = 'DELETED';
        }
      });
  },
});

export const { clearError, clearCities } = locationsSlice.actions;
export default locationsSlice.reducer;