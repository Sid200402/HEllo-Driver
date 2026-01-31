import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as zoneThunks from '../store/slices/zones/thunks';
import { clearError } from '../store/slices/zones';
import { ZoneStatus } from '../store/slices/zones/types';

export const useZones = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { zones, stats, loading, error } = useSelector(
    (state: RootState) => state.zones
  );

  const getZoneStats = () => {
    return dispatch(zoneThunks.fetchZoneStats());
  };

  const getZones = (params?: { 
    search?: string;
    name?: string;
    code?: string;
    city?: string;
    status?: string;
    page?: number;
    limit?: number;
  }) => {
    return dispatch(zoneThunks.fetchZones(params));
  };

  const createNewZone = (data: any) => {
    return dispatch(zoneThunks.createZone(data));
  };

  const updateExistingZone = (id: string, data: any) => {
    return dispatch(zoneThunks.updateZone({ id, data }));
  };

  const updateZoneStatus = (id: string, status: ZoneStatus) => {
    return dispatch(zoneThunks.updateZoneStatus({ id, status }));
  };

  const removeZone = (id: string, hard: boolean = false) => {
    return dispatch(zoneThunks.deleteZone({ id, hard }));
  };

  const activateZone = (id: string) => {
    return dispatch(zoneThunks.activateZone(id));
  };

  const deactivateZone = (id: string) => {
    return dispatch(zoneThunks.deactivateZone(id));
  };

  const clearZoneError = () => {
    dispatch(clearError());
  };

  return {
    zones,
    stats,
    loading,
    error,
    getZoneStats,
    getZones,
    createNewZone,
    updateExistingZone,
    updateZoneStatus,
    removeZone,
    activateZone,
    deactivateZone,
    clearZoneError,
  };
};