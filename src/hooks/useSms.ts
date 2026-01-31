import { useAppDispatch, useAppSelector } from '../store';
import { fetchSmsConfig, updateSmsConfig } from '../store/slices/sms';
import { UpdateSmsConfigDto } from '../store/slices/sms/types';

export const useSms = () => {
  const dispatch = useAppDispatch();
  const { config, loading, error } = useAppSelector((state) => state.sms);

  const loadConfig = () => {
    dispatch(fetchSmsConfig());
  };

  const updateConfig = (data: UpdateSmsConfigDto) => {
    return dispatch(updateSmsConfig(data));
  };

  return {
    config,
    loading,
    error,
    loadConfig,
    updateConfig,
  };
};