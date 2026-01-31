import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as globalParametersThunks from '../store/slices/global-parameters/thunks';
import { clearError } from '../store/slices/global-parameters';
import { Currency, DistanceUnit, TemperatureUnit, UpdateGlobalParameterDto } from '../store/slices/global-parameters/types';
import { formatCurrency, formatDistanceFromStandard, formatTemperature, convertFromStandard, convertToStandard, convertTemperature } from '../lib/utils/units';

export const useGlobalParameters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { parameters, loading, error } = useSelector(
    (state: RootState) => state.globalParameters
  );

  const getGlobalParameters = () => {
    return dispatch(globalParametersThunks.fetchGlobalParameters());
  };

  const updateParameters = async (data: UpdateGlobalParameterDto) => {
    try {
      // Only send allowed fields to prevent API errors
      const allowedFields = [
        'defaultCurrency', 'decimalPlaces', 'dateFormat', 'timeFormat', 'defaultTimezone',
        'weekStartDay', 'distanceUnit', 'temperatureUnit', 'maxCancellationTime',
        'driverSearchRadius', 'maxWaitTime', 'rideRequestTimeout', 'allowRideScheduling',
        'allowRideSharing', 'minDriverRating', 'documentExpiryAlert', 'autoApproveDrivers',
        'requireBackgroundCheck', 'emailNotifications', 'smsNotifications', 'pushNotifications'
      ];
      
      const cleanData = Object.keys(data)
        .filter(key => allowedFields.includes(key))
        .reduce((obj, key) => {
          obj[key] = data[key];
          return obj;
        }, {} as any);
      
      const result = await dispatch(globalParametersThunks.updateGlobalParameters(cleanData));
      if (globalParametersThunks.updateGlobalParameters.fulfilled.match(result)) {
        await dispatch(globalParametersThunks.fetchGlobalParameters());
        return result;
      } else {
        throw new Error(error || 'Update failed');
      }
    } catch (error) {
      throw error;
    }
  };

  const updateCurrency = (currency: Currency) => {
    return dispatch(globalParametersThunks.updateCurrency(currency));
  };

  const updateDistanceUnit = (unit: DistanceUnit) => {
    return dispatch(globalParametersThunks.updateDistanceUnit(unit));
  };

  const updateTemperatureUnit = (unit: TemperatureUnit) => {
    return dispatch(globalParametersThunks.updateTemperatureUnit(unit));
  };

  const clearParametersError = () => {
    dispatch(clearError());
  };

  // Utility functions for formatting with current global settings
  const formatCurrencyValue = (amount: number | string): string => {
    if (!parameters) {
      return `$${parseFloat(String(amount)).toFixed(2)}`;
    }
    const currency = parameters.defaultCurrency as Currency;
    const decimalPlaces = parameters.decimalPlaces;
    const result = formatCurrency(amount, currency, decimalPlaces);
    return result;
  };

  const formatDistanceValue = (valueInKm: number | string): string => {
    const numValue = typeof valueInKm === 'string' ? parseFloat(valueInKm) : valueInKm;
    if (!parameters) return `${numValue.toFixed(1)} km`;
    return formatDistanceFromStandard(numValue, parameters.distanceUnit);
  };

  const formatTemperatureValue = (value: number, fromUnit?: TemperatureUnit): string => {
    if (!parameters) return `${value.toFixed(1)}°C`;
    
    const displayValue = fromUnit && fromUnit !== parameters.temperatureUnit
      ? convertTemperature(value, fromUnit, parameters.temperatureUnit)
      : value;
    
    return formatTemperature(displayValue, parameters.temperatureUnit);
  };

  // Convert user input to standard units for API (km for distance)
  const convertInputToStandardUnits = (value: number, inputUnit: DistanceUnit): number => {
    return convertToStandard(value, inputUnit);
  };

  // Convert from standard units for display
  const convertFromStandardUnits = (valueInKm: number): number => {
    if (!parameters) return valueInKm;
    return convertFromStandard(valueInKm, parameters.distanceUnit);
  };

  // Format date according to global date format
  const formatDateValue = (date: string | Date): string => {
    if (!date) return 'N/A';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    const dateFormat = parameters?.dateFormat;
    if (!dateFormat) {
      return dateObj.toLocaleDateString();
    }
    
    const day = dateObj.getDate().toString().padStart(2, '0');
    const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
    const year = dateObj.getFullYear();
    
    let result;
    switch (dateFormat) {
      case 'DD/MM/YYYY':
        result = `${day}/${month}/${year}`;
        break;
      case 'MM/DD/YYYY':
        result = `${month}/${day}/${year}`;
        break;
      case 'YYYY-MM-DD':
        result = `${year}-${month}-${day}`;
        break;
      default:
        result = dateObj.toLocaleDateString();
    }
    return result;
  };



  return {
    parameters,
    loading,
    error,
    getGlobalParameters,
    updateParameters,
    updateCurrency,
    updateDistanceUnit,
    updateTemperatureUnit,
    clearParametersError,
    formatCurrencyValue,
    formatDistanceValue,
    formatTemperatureValue,
    convertInputToStandardUnits,
    convertFromStandardUnits,
    formatDateValue,
  };
};