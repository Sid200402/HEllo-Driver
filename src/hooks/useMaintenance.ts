import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as maintenanceThunks from '../store/slices/maintenance/thunks';
import { clearError } from '../store/slices/maintenance';
import { CreateMaintenanceDto, UpdateMaintenanceConfigDto } from '../store/slices/maintenance/types';

export const useMaintenance = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { config, history, loading, error, pagination } = useSelector(
    (state: RootState) => state.maintenance
  );

  const getMaintenanceConfig = () => {
    return dispatch(maintenanceThunks.fetchMaintenanceConfig());
  };

  const updateConfig = (data: UpdateMaintenanceConfigDto) => {
    return dispatch(maintenanceThunks.updateMaintenanceConfig(data));
  };

  const enableMaintenance = (data: CreateMaintenanceDto) => {
    return dispatch(maintenanceThunks.enableMaintenance(data));
  };

  const disableMaintenance = () => {
    return dispatch(maintenanceThunks.disableMaintenance());
  };

  const getMaintenanceHistory = (params?: any) => {
    return dispatch(maintenanceThunks.fetchMaintenanceHistory(params));
  };

  const clearMaintenanceError = () => {
    dispatch(clearError());
  };

  return {
    config,
    history,
    loading,
    error,
    pagination,
    getMaintenanceConfig,
    updateConfig,
    enableMaintenance,
    disableMaintenance,
    getMaintenanceHistory,
    clearMaintenanceError,
  };
};