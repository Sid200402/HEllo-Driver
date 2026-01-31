import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as systemSettingsThunks from '../store/slices/system-settings/thunks';
import { clearError } from '../store/slices/system-settings/slice';
import type { UpdateSystemSettingDto } from '../store/slices/system-settings/types';

export const useSystemSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { settings, loading, error } = useSelector(
    (state: RootState) => state.systemSettings
  );

  const getSystemSettings = () => {
    return dispatch(systemSettingsThunks.fetchSystemSettings());
  };

  const updateSettings = (data: UpdateSystemSettingDto) => {
    return dispatch(systemSettingsThunks.updateSystemSettings(data));
  };

  const clearSettingsError = () => {
    dispatch(clearError());
  };

  return {
    settings,
    loading,
    error,
    getSystemSettings,
    updateSettings,
    clearSettingsError,
  };
};