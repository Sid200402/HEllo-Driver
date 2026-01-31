import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as paymentThunks from '../store/slices/payment/thunks';
import { clearError } from '../store/slices/payment';

export const usePayment = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { gateways, payments, stats, settings, loading, error } = useSelector(
    (state: RootState) => state.payment
  );

  const getGateways = (params?: { offset?: number; limit?: number; search?: string }) => {
    return dispatch(paymentThunks.fetchGateways(params));
  };

  const createNewGateway = (data: any) => {
    return dispatch(paymentThunks.createGateway(data));
  };

  const updateGatewayConfig = (provider: string, config: any, isTestMode: boolean) => {
    return dispatch(paymentThunks.updateGatewayConfig({ provider, config, isTestMode }));
  };

  const updateGatewayMode = (provider: string, isTestMode: boolean) => {
    return dispatch(paymentThunks.updateGatewayMode({ provider, isTestMode }));
  };

  const updateGatewayStatus = (provider: string, status: string) => {
    return dispatch(paymentThunks.updateGatewayStatus({ provider, status }));
  };

  const getGatewayConfig = (provider: string, isTestMode: boolean) => {
    return dispatch(paymentThunks.getGatewayConfig({ provider, isTestMode }));
  };

  const getPayments = (params?: { 
    offset?: number; 
    limit?: number; 
    paymentStatus?: string; 
    gatewayName?: string 
  }) => {
    return dispatch(paymentThunks.fetchPayments(params));
  };

  const getStats = () => {
    return dispatch(paymentThunks.fetchPaymentStats());
  };

  const getSettings = () => {
    return dispatch(paymentThunks.fetchPaymentSettings());
  };

  const createSettings = (data: any) => {
    return dispatch(paymentThunks.createPaymentSettings(data));
  };

  const updateSettings = (id: string, data: any) => {
    return dispatch(paymentThunks.updatePaymentSettings({ id, data }));
  };

  const deleteSettings = (id: string) => {
    return dispatch(paymentThunks.deletePaymentSettings(id));
  };

  const clearPaymentError = () => {
    dispatch(clearError());
  };

  return {
    gateways,
    payments,
    stats,
    settings,
    loading,
    error,
    getGateways,
    createNewGateway,
    updateGatewayConfig,
    updateGatewayMode,
    updateGatewayStatus,
    getGatewayConfig,
    getPayments,
    getStats,
    getSettings,
    createSettings,
    updateSettings,
    deleteSettings,
    clearPaymentError,
  };
};