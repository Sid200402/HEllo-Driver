import { createSlice } from "@reduxjs/toolkit";
import { UserState } from "./types";
import { fetchUsers, fetchUserById, updateUserStatus, updateUserDetails, fetchUserStats, createUser } from "./thunks";

const initialState: UserState = {
  users: [],
  selectedUser: null,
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

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        // Transform API response to match User interface
        const transformedUsers = action.payload.result?.map((apiUser: any) => ({
          id: apiUser.id,
          loginid: apiUser.loginId,
          userid: apiUser.userId,
          email: apiUser.email || '',
          roles: apiUser.roles,
          status: apiUser.status,
          createdat: apiUser.createdAt,
          updatedat: apiUser.updatedAt,
          firstname: apiUser.firstName,
          middlename: apiUser.middleName,
          lastname: apiUser.lastName,
          phone: apiUser.phoneNumber,
          dateofbirth: apiUser.dateOfBirth || '',
          gender: apiUser.gender,
          profilepicture: apiUser.profilePicture,
          bio: apiUser.bio,
          address: apiUser.address,
          cityid: apiUser.cityId,
          totalrides: apiUser.totalRides || 0,
          isactive: apiUser.status === 'ACTIVE',
          isverified: true
        })) || [];
        state.users = transformedUsers;
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch users";
      })
      // Fetch User by ID
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        // Transform API response to match User interface
        const apiUser = action.payload;
        if (apiUser) {
          state.selectedUser = {
            id: apiUser.id,
            loginid: apiUser.loginId,
            userid: apiUser.userId,
            email: apiUser.email || '',
            roles: apiUser.roles,
            status: apiUser.status,
            createdat: apiUser.createdAt,
            updatedat: apiUser.updatedAt,
            firstname: apiUser.firstName,
            middlename: apiUser.middleName,
            lastname: apiUser.lastName,
            phone: apiUser.phoneNumber || '',
            dateofbirth: apiUser.dateOfBirth || '',
            gender: apiUser.gender,
            profilepicture: apiUser.profilePicture,
            bio: apiUser.bio,
            address: apiUser.address,
            cityid: apiUser.cityId,
            isactive: apiUser.status === 'ACTIVE',
            isverified: true
          };
        }
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch user";
      })
      // Update User Status
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(user => user.id === action.payload.accountid);
        if (index !== -1) {
          state.users[index].status = action.payload.status;
        }
        if (state.selectedUser?.id === action.payload.accountid) {
          state.selectedUser.status = action.payload.status;
        }
      })
      .addCase(updateUserStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update user status";
      })
      // Update User Details
      .addCase(updateUserDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(user => user.id === action.payload.accountid);
        if (index !== -1) {
          state.users[index] = { ...state.users[index], ...action.payload.data };
        }
        if (state.selectedUser?.id === action.payload.accountid) {
          state.selectedUser = { ...state.selectedUser, ...action.payload.data };
        }
      })
      .addCase(updateUserDetails.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update user details";
      })
      // Fetch User Stats
      .addCase(fetchUserStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchUserStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch user stats";
      })
      // Create User
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        // User will be added to the list when we refresh the data
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to create user";
      });
  },
});

export const { clearError, clearSelectedUser, setPagination } = userSlice.actions;
export default userSlice.reducer;