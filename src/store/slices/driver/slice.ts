import { createSlice } from "@reduxjs/toolkit";
import { DriverState } from "./types";
import { fetchDrivers, fetchDriverById, fetchDriverStats, updateDriverActiveStatus, updateDriverStatus, updateDriverVerified, updateDriverDetails, createDriver } from "./thunks";

const initialState: DriverState = {
  drivers: [],
  selectedDriver: null,
  stats: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const driverSlice = createSlice({
  name: "driver",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedDriver: (state) => {
      state.selectedDriver = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Drivers
      .addCase(fetchDrivers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDrivers.fulfilled, (state, action) => {
        state.loading = false;
        // Transform API response to match Driver interface
        const transformedDrivers = action.payload.result?.map((apiDriver: any) => ({
          id: apiDriver.id,
          driverid: apiDriver.userId,
          firstname: apiDriver.firstName,
          middlename: apiDriver.middleName,
          lastname: apiDriver.lastName,
          email: apiDriver.email || '',
          phone: apiDriver.phoneNumber || '',
          address: apiDriver.address,
          pincode: apiDriver.pincode,
          profilepicture: apiDriver.profilePicture || '',
          dateofbirth: apiDriver.dateOfBirth,
          vehicle: apiDriver.vehicle || '',
          license: apiDriver.license || '',
          totalrides: apiDriver.totalRides || 0,
          earnings: apiDriver.earnings || '0',
          rating: apiDriver.rating || '0.00',
          activestatus: apiDriver.activeStatus,
          isverified: apiDriver.isVerified,
          termsaccepted: apiDriver.termsAccepted,
          status: apiDriver.status,
          accountid: apiDriver.id,
          createdat: apiDriver.createdAt,
        })) || [];
        state.drivers = transformedDrivers;
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchDrivers.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch drivers";
      })
      // Fetch Driver By ID
      .addCase(fetchDriverById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDriverById.fulfilled, (state, action) => {
        state.loading = false;
        const apiData = action.payload;
        const driverData = apiData.driver;
        state.selectedDriver = {
          id: driverData.id,
          driverid: apiData.userId,
          firstname: driverData.firstName,
          middlename: driverData.middleName,
          lastname: driverData.lastName,
          email: apiData.email || '',
          phone: apiData.phoneNumber || '',
          address: driverData.address,
          pincode: driverData.pincode,
          profilepicture: driverData.profilePicture || '',
          dateofbirth: driverData.dateOfBirth,
          vehicle: driverData.vehicle || '',
          license: driverData.license || '',
          totalrides: driverData.totalRides || 0,
          earnings: driverData.earnings || '0',
          rating: driverData.rating || '0.00',
          activestatus: driverData.activeStatus,
          isverified: driverData.isVerified,
          termsaccepted: driverData.termsAccepted,
          status: apiData.status,
          accountid: apiData.id,
          createdat: apiData.createdAt,
          // Additional fields from new API structure
          userId: apiData.userId,
          phoneNumber: apiData.phoneNumber,
          accountId: apiData.id,
          firstName: driverData.firstName,
          middleName: driverData.middleName,
          lastName: driverData.lastName,
          profilePicture: driverData.profilePicture,
          dateOfBirth: driverData.dateOfBirth,
          gender: driverData.gender,
          drivingExperience: driverData.drivingExperience,
          activeStatus: driverData.activeStatus,
          isVerified: driverData.isVerified,
          termsAccepted: driverData.termsAccepted,
          totalRides: driverData.totalRides,
          createdAt: apiData.createdAt,
          updatedAt: apiData.updatedAt,
          documents: driverData.documents || [],
          state: driverData.state,
          city: driverData.city,
        };
      })
      .addCase(fetchDriverById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch driver";
      })
      // Fetch Driver Stats
      .addCase(fetchDriverStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDriverStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDriverStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch driver stats";
      })
      // Update Driver Active Status
      .addCase(updateDriverActiveStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDriverActiveStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.drivers.findIndex(driver => driver.accountid === action.payload.accountid);
        if (index !== -1) {
          state.drivers[index].activestatus = action.payload.activeStatus;
        }
      })
      .addCase(updateDriverActiveStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update driver active status";
      })
      // Update Driver Status
      .addCase(updateDriverStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDriverStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.drivers.findIndex(driver => driver.accountid === action.payload.accountid);
        if (index !== -1) {
          state.drivers[index].status = action.payload.status;
        }
      })
      .addCase(updateDriverStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update driver status";
      })
      // Update Driver Verified
      .addCase(updateDriverVerified.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDriverVerified.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.drivers.findIndex(driver => driver.accountid === action.payload.accountid);
        if (index !== -1) {
          state.drivers[index].isverified = action.payload.isVerified;
        }
      })
      .addCase(updateDriverVerified.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update driver verification";
      })
      // Update Driver Details
      .addCase(updateDriverDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDriverDetails.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.drivers.findIndex(driver => driver.accountid === action.payload.accountid);
        if (index !== -1) {
          state.drivers[index] = { ...state.drivers[index], ...action.payload.data };
        }
      })
      .addCase(updateDriverDetails.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update driver details";
      })
      // Create Driver
      .addCase(createDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDriver.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(createDriver.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        if (payload?.data?.errors) {
          state.error = payload.data.errors.join(', ');
        } else {
          state.error = payload?.message || payload?.messageId || "Failed to create driver";
        }
      });
  },
});

export const { clearError, clearSelectedDriver } = driverSlice.actions;
export default driverSlice.reducer;