import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchDrivers, fetchDriverById, fetchDriverStats, updateDriverActiveStatus, updateDriverStatus, updateDriverVerified, updateDriverDetails, createDriver, clearError, clearSelectedDriver } from "../store/slices/driver";
import { FetchDriversParams, UpdateDriverStatusParams, UpdateDriverDetailsParams, CreateDriverParams } from "../store/slices/driver/types";

export const useDrivers = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { drivers, selectedDriver, stats, loading, error, pagination } = useSelector((state: RootState) => state.drivers);

  const getDrivers = (params?: FetchDriversParams) => {
    return dispatch(fetchDrivers(params));
  };

  const getDriverById = (id: string) => {
    return dispatch(fetchDriverById(id));
  };

  const getStats = () => {
    return dispatch(fetchDriverStats());
  };

  const updateActiveStatus = (params: { accountid: string; activeStatus: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK' }) => {
    return dispatch(updateDriverActiveStatus(params));
  };

  const updateStatus = (params: { accountid: string; status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED' }) => {
    return dispatch(updateDriverStatus(params));
  };

  const updateVerified = (params: { accountid: string; isVerified: boolean }) => {
    return dispatch(updateDriverVerified(params));
  };

  const updateDetails = (params: { accountid: string; data: any }) => {
    return dispatch(updateDriverDetails(params));
  };

  const createNewDriver = (driverData: CreateDriverParams) => {
    return dispatch(createDriver(driverData));
  };

  const clearDriversError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedDriver());
  };

  return {
    drivers,
    selectedDriver,
    stats,
    loading,
    error,
    pagination,
    getDrivers,
    getDriverById,
    getStats,
    updateActiveStatus,
    updateStatus,
    updateVerified,
    updateDetails,
    createNewDriver,
    clearDriversError,
    clearSelected,
  };
};