import { Currency, DistanceUnit, TemperatureUnit } from '@/store/slices/global-parameters/types';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.USD]: '$',
  [Currency.EUR]: '€',
  [Currency.GBP]: '£',
  [Currency.JPY]: '¥',
  [Currency.AUD]: 'A$',
  [Currency.CAD]: 'C$',
  [Currency.CHF]: 'CHF',
  [Currency.CNY]: '¥',
  [Currency.INR]: '₹',
  [Currency.KRW]: '₩',
  [Currency.SGD]: 'S$',
  [Currency.HKD]: 'HK$',
  [Currency.NZD]: 'NZ$',
  [Currency.SEK]: 'kr',
  [Currency.NOK]: 'kr',
  [Currency.DKK]: 'kr',
  [Currency.PLN]: 'zł',
  [Currency.CZK]: 'Kč',
  [Currency.HUF]: 'Ft',
  [Currency.RUB]: '₽',
  [Currency.BRL]: 'R$',
  [Currency.MXN]: '$',
  [Currency.ARS]: '$',
  [Currency.CLP]: '$',
  [Currency.COP]: '$',
  [Currency.PEN]: 'S/',
  [Currency.ZAR]: 'R',
  [Currency.EGP]: 'E£',
  [Currency.NGN]: '₦',
  [Currency.KES]: 'KSh',
  [Currency.GHS]: 'GH₵',
  [Currency.MAD]: 'MAD',
  [Currency.TND]: 'TND',
  [Currency.AED]: 'AED',
  [Currency.SAR]: 'SAR',
  [Currency.QAR]: 'QAR',
  [Currency.KWD]: 'KWD',
  [Currency.BHD]: 'BHD',
  [Currency.OMR]: 'OMR',
  [Currency.JOD]: 'JOD',
  [Currency.LBP]: 'L£',
  [Currency.ILS]: '₪',
  [Currency.TRY]: '₺',
  [Currency.PKR]: '₨',
  [Currency.BDT]: '৳',
  [Currency.LKR]: 'Rs',
  [Currency.NPR]: 'Rs',
  [Currency.BTN]: 'Nu',
  [Currency.MVR]: 'Rf',
  [Currency.THB]: '฿',
  [Currency.VND]: '₫',
  [Currency.IDR]: 'Rp',
  [Currency.MYR]: 'RM',
  [Currency.PHP]: '₱',
  [Currency.TWD]: 'NT$',
};

// Format currency with symbol (no conversion)
export const formatCurrency = (amount: number | string, currency: Currency, decimalPlaces: number = 2): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (typeof numAmount !== 'number' || isNaN(numAmount)) return '$0.00';
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  return `${symbol}${numAmount.toFixed(decimalPlaces)}`;
};

// Convert from backend standard units (km) to display units
export const convertFromStandard = (value: number | string, displayUnit: DistanceUnit): number => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  if (typeof numValue !== 'number' || isNaN(numValue)) return 0;
  if (displayUnit === DistanceUnit.MILES) {
    return numValue * 0.621371; // km to miles
  }
  return numValue; // already km
};

// Convert from display units to backend standard units (km)
export const convertToStandard = (value: number | string, inputUnit: DistanceUnit): number => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  if (typeof numValue !== 'number' || isNaN(numValue)) return 0;
  if (inputUnit === DistanceUnit.MILES) {
    return numValue * 1.60934; // miles to km
  }
  return numValue; // already km
};

// Format distance for display (converts from standard km if needed)
export const formatDistanceFromStandard = (valueInKm: number | string, displayUnit: DistanceUnit, decimalPlaces: number = 1): string => {
  const numValue = typeof valueInKm === 'string' ? parseFloat(valueInKm) : valueInKm;
  if (typeof numValue !== 'number' || isNaN(numValue)) return '0 km';
  const displayValue = convertFromStandard(numValue, displayUnit);
  const unit = displayUnit || 'km'; // Fallback to km if displayUnit is undefined
  return `${displayValue.toFixed(decimalPlaces)} ${unit}`;
};

// Temperature conversions
export const convertTemperature = (value: number, from: TemperatureUnit, to: TemperatureUnit): number => {
  if (from === to) return value;
  
  if (from === TemperatureUnit.CELSIUS && to === TemperatureUnit.FAHRENHEIT) {
    return (value * 9/5) + 32;
  }
  
  if (from === TemperatureUnit.FAHRENHEIT && to === TemperatureUnit.CELSIUS) {
    return (value - 32) * 5/9;
  }
  
  return value;
};

// Format temperature with unit
export const formatTemperature = (value: number, unit: TemperatureUnit, decimalPlaces: number = 1): string => {
  const symbol = unit === TemperatureUnit.CELSIUS ? '°C' : '°F';
  return `${value.toFixed(decimalPlaces)}${symbol}`;
};

// Convert user input back to base units (for API)
export const convertToBaseUnits = (
  value: number,
  currentUnit: DistanceUnit | TemperatureUnit,
  baseUnit: DistanceUnit | TemperatureUnit
): number => {
  if (currentUnit === baseUnit) return value;
  
  // Distance conversion - always convert to km for backend
  if (currentUnit === DistanceUnit.MILES) {
    return value * 1.60934; // miles to km
  }
  
  // Temperature conversion
  if (currentUnit === TemperatureUnit.FAHRENHEIT && baseUnit === TemperatureUnit.CELSIUS) {
    return (value - 32) * 5/9;
  }
  if (currentUnit === TemperatureUnit.CELSIUS && baseUnit === TemperatureUnit.FAHRENHEIT) {
    return (value * 9/5) + 32;
  }
  
  return value;
};