import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchApplications, fetchApplicationById, fetchApplicationStats, updateApplicationStatus, updateDocumentStatus, clearError, clearSelectedApplication } from "../store/slices/application";
import { FetchApplicationsParams, UpdateApplicationStatusParams } from "../store/slices/application/types";

export const useApplications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { applications, selectedApplication, stats, loading, error, pagination } = useSelector((state: RootState) => state.applications);

  const getApplications = (params?: FetchApplicationsParams) => {
    return dispatch(fetchApplications(params));
  };

  const getApplicationById = (id: string) => {
    return dispatch(fetchApplicationById(id));
  };

  const getStats = () => {
    return dispatch(fetchApplicationStats());
  };

  const updateStatus = (params: UpdateApplicationStatusParams) => {
    return dispatch(updateApplicationStatus(params));
  };

  const updateDocStatus = (params: { documentId: string; verificationStatus: 'ACTIVE' | 'REJECTED'; rejectionReason?: string }) => {
    return dispatch(updateDocumentStatus(params));
  };

  const clearApplicationsError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedApplication());
  };

  return {
    applications,
    selectedApplication,
    stats,
    loading,
    error,
    pagination,
    getApplications,
    getApplicationById,
    getStats,
    updateStatus,
    updateDocStatus,
    clearApplicationsError,
    clearSelected,
  };
};