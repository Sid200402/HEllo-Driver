import { useGlobalParameters } from '@/hooks/useGlobalParameters';

// Currency formatting
export const formatCurrency = (amount: number, globalParams?: any) => {
  const currency = globalParams?.defaultCurrency || 'USD';
  const decimalPlaces = globalParams?.decimalPlaces || 2;
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(amount);
};

// Date formatting
export const formatDate = (date: string | Date, globalParams?: any) => {
  const dateFormat = globalParams?.dateFormat || 'MM/DD/YYYY';
  const timezone = globalParams?.defaultTimezone || 'UTC';
  
  const dateObj = new Date(date);
  
  // Convert format string to Intl.DateTimeFormat options
  const formatOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
  };
  
  if (dateFormat.includes('MM')) formatOptions.month = '2-digit';
  if (dateFormat.includes('DD')) formatOptions.day = '2-digit';
  if (dateFormat.includes('YYYY')) formatOptions.year = 'numeric';
  
  return new Intl.DateTimeFormat('en-US', formatOptions).format(dateObj);
};

// Time formatting
export const formatTime = (date: string | Date, globalParams?: any) => {
  const timeFormat = globalParams?.timeFormat || '24-hour';
  const timezone = globalParams?.defaultTimezone || 'UTC';
  
  const dateObj = new Date(date);
  
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: timeFormat === '12-hour',
  }).format(dateObj);
};

// Distance formatting
export const formatDistance = (distance: number, globalParams?: any) => {
  const unit = globalParams?.distanceUnit || 'km';
  const decimalPlaces = globalParams?.decimalPlaces || 2;
  
  return `${distance.toFixed(decimalPlaces)} ${unit}`;
};

// Temperature formatting
export const formatTemperature = (temp: number, globalParams?: any) => {
  const unit = globalParams?.temperatureUnit || 'celsius';
  const symbol = unit === 'celsius' ? '°C' : '°F';
  
  return `${temp}${symbol}`;
};

// Number formatting with decimal places
export const formatNumber = (number: number, globalParams?: any) => {
  const decimalPlaces = globalParams?.decimalPlaces || 2;
  return number.toFixed(decimalPlaces);
};

// Hook to get formatted values
export const useFormatters = () => {
  const { globalParameters } = useGlobalParameters();
  
  return {
    formatCurrency: (amount: number) => formatCurrency(amount, globalParameters),
    formatDate: (date: string | Date) => formatDate(date, globalParameters),
    formatTime: (date: string | Date) => formatTime(date, globalParameters),
    formatDistance: (distance: number) => formatDistance(distance, globalParameters),
    formatTemperature: (temp: number) => formatTemperature(temp, globalParameters),
    formatNumber: (number: number) => formatNumber(number, globalParameters),
    currency: globalParameters?.defaultCurrency || 'USD',
    distanceUnit: globalParameters?.distanceUnit || 'km',
    temperatureUnit: globalParameters?.temperatureUnit || 'celsius',
    dateFormat: globalParameters?.dateFormat || 'MM/DD/YYYY',
    timeFormat: globalParameters?.timeFormat || '24-hour',
    timezone: globalParameters?.defaultTimezone || 'UTC',
  };
};