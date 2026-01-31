import { createSlice } from "@reduxjs/toolkit";
import { ApplicationState } from "./types";
import { fetchApplications, fetchApplicationById, fetchApplicationStats, updateApplicationStatus, updateDocumentStatus } from "./thunks";

const initialState: ApplicationState = {
  applications: [],
  selectedApplication: null,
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

const applicationSlice = createSlice({
  name: "application",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedApplication: (state) => {
      state.selectedApplication = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Applications
      .addCase(fetchApplications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.loading = false;
        const rawApplications = action.payload.result || [];
        state.applications = rawApplications.map((app: any) => ({
          applicationId: app.id,
          applicationStatus: app.status,
          registrationStep: app.registrationStep,
          remarks: app.remarks,
          reviewedBy: app.reviewedBy,
          reviewedAt: app.reviewedAt,
          submittedAt: app.submittedAt,
          applicationDate: app.createdAt,
          // Driver details
          driverId: app.driver?.id,
          firstName: app.driver?.firstName,
          middleName: app.driver?.middleName,
          lastName: app.driver?.lastName,
          applicant: `${app.driver?.firstName || ''} ${app.driver?.lastName || ''}`.trim(),
          address: app.driver?.address,
          pincode: app.driver?.pincode,
          profilePicture: app.driver?.profilePicture,
          dateOfBirth: app.driver?.dateOfBirth,
          gender: app.driver?.gender,
          isVerified: app.driver?.isVerified,
          activeStatus: app.driver?.activeStatus,
          rating: app.driver?.rating,
          totalRides: app.driver?.totalRides,
          // Account details
          accountId: app.account?.id,
          userId: app.account?.userId,
          loginId: app.account?.loginId,
          phone: app.account?.phoneNumber,
          email: app.account?.email,
          accountStatus: app.account?.status,
          userSegment: app.account?.userSegment,
          accountCreatedAt: app.account?.createdAt,
          // Documents
          documents: app.driver?.documents || [],
        }));
        state.pagination = {
          page: 1,
          limit: 10,
          total: action.payload.count || 0,
          totalPages: Math.ceil((action.payload.count || 0) / 10),
        };
      })
      .addCase(fetchApplications.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch applications";
      })
      // Fetch Application By ID
      .addCase(fetchApplicationById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApplicationById.fulfilled, (state, action) => {
        state.loading = false;
        const app = action.payload.result;
        if (app) {
          state.selectedApplication = {
            id: app.id,
            applicationId: app.id,
            status: app.status,
            registrationStep: app.registrationStep,
            remarks: app.remarks,
            reviewedBy: app.reviewedBy,
            reviewedAt: app.reviewedAt,
            submittedAt: app.submittedAt,
            createdAt: app.createdAt,
            updatedAt: app.updatedAt,
            driverId: app.driverId,
            accountId: app.accountId,
            driver: app.driver,
            account: app.account,
          };
        }
      })
      .addCase(fetchApplicationById.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch application details";
      })
      // Fetch Application Stats
      .addCase(fetchApplicationStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApplicationStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchApplicationStats.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to fetch application stats";
      })
      // Update Application Status
      .addCase(updateApplicationStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.applications.findIndex(app => 
          (app.applicationId || app.applicationid) === action.payload.id
        );
        if (index !== -1) {
          // Update both new and legacy field names for compatibility
          if (state.applications[index].applicationStatus !== undefined) {
            state.applications[index].applicationStatus = action.payload.status;
          }
          if (state.applications[index].applicationstatus !== undefined) {
            state.applications[index].applicationstatus = action.payload.status;
          }
          state.applications[index].remarks = action.payload.remarks || null;
          if (state.applications[index].reviewedAt !== undefined) {
            state.applications[index].reviewedAt = new Date().toISOString();
          }
          if (state.applications[index].revieweddate !== undefined) {
            state.applications[index].revieweddate = new Date().toISOString();
          }
        }
      })
      .addCase(updateApplicationStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update application status";
      })
      // Update Document Status
      .addCase(updateDocumentStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDocumentStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.applications.forEach(app => {
          app.documents?.forEach(doc => {
            if (doc.documentType === action.payload.documentId) {
              doc.verificationStatus = action.payload.verificationStatus;
              doc.rejectionReason = action.payload.rejectionReason;
            }
          });
        });
      })
      .addCase(updateDocumentStatus.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as any;
        state.error = payload?.message || payload?.messageId || "Failed to update document status";
      });
  },
});

export const { clearError, clearSelectedApplication } = applicationSlice.actions;
export default applicationSlice.reducer;