import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchRides, fetchRideStats, updateRideStatus, clearError, clearSelectedRide } from "../store/slices/rides";
import { FetchRidesParams, UpdateRideStatusParams } from "../store/slices/rides/types";

export const useRides = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { rides, selectedRide, stats, loading, error, pagination } = useSelector((state: RootState) => state.rides);

  const getRides = (params?: FetchRidesParams) => {
    return dispatch(fetchRides(params));
  };

  const getStats = () => {
    return dispatch(fetchRideStats());
  };

  const updateStatus = (params: UpdateRideStatusParams) => {
    return dispatch(updateRideStatus(params));
  };

  const clearRidesError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedRide());
  };

  return {
    rides,
    selectedRide,
    stats,
    loading,
    error,
    pagination,
    getRides,
    getStats,
    updateStatus,
    clearRidesError,
    clearSelected,
  };
};