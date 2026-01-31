import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as timeZoneThunks from '../store/slices/time-zones/thunks';
import { clearError } from '../store/slices/time-zones';

export const useTimeZones = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { timeZones, loading, error } = useSelector(
    (state: RootState) => state.timeZones
  );

  const getTimeZones = (params?: { limit?: number; offset?: number; search?: string; status?: string }) => {
    return dispatch(timeZoneThunks.fetchTimeZones(params));
  };

  const createTimeZone = (data: any) => {
    return dispatch(timeZoneThunks.createTimeZone(data));
  };

  const updateTimeZone = (id: string, data: any) => {
    return dispatch(timeZoneThunks.updateTimeZone({ id, data }));
  };

  const updateTimeZoneStatus = (id: string, status: string) => {
    return dispatch(timeZoneThunks.updateTimeZoneStatus({ id, status }));
  };

  const clearTimeZoneError = () => {
    dispatch(clearError());
  };

  return {
    timeZones,
    loading,
    error,
    getTimeZones,
    createTimeZone,
    updateTimeZone,
    updateTimeZoneStatus,
    clearTimeZoneError,
  };
};