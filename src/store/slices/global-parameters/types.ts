export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  JPY = 'JPY',
  AUD = 'AUD',
  CAD = 'CAD',
  CHF = 'CHF',
  CNY = 'CNY',
  INR = 'INR',
  KRW = 'KRW',
  SGD = 'SGD',
  HKD = 'HKD',
  NZD = 'NZD',
  SEK = 'SEK',
  NOK = 'NOK',
  DKK = 'DKK',
  PLN = 'PLN',
  CZK = 'CZK',
  HUF = 'HUF',
  RUB = 'RUB',
  BRL = 'BRL',
  MXN = 'MXN',
  ARS = 'ARS',
  CLP = 'CLP',
  COP = 'COP',
  PEN = 'PEN',
  ZAR = 'ZAR',
  EGP = 'EGP',
  NGN = 'NGN',
  KES = 'KES',
  GHS = 'GHS',
  MAD = 'MAD',
  TND = 'TND',
  AED = 'AED',
  SAR = 'SAR',
  QAR = 'QAR',
  KWD = 'KWD',
  BHD = 'BHD',
  OMR = 'OMR',
  JOD = 'JOD',
  LBP = 'LBP',
  ILS = 'ILS',
  TRY = 'TRY',
  PKR = 'PKR',
  BDT = 'BDT',
  LKR = 'LKR',
  NPR = 'NPR',
  BTN = 'BTN',
  MVR = 'MVR',
  THB = 'THB',
  VND = 'VND',
  IDR = 'IDR',
  MYR = 'MYR',
  PHP = 'PHP',
  TWD = 'TWD',
}

export enum DistanceUnit {
  KILOMETERS = 'km',
  MILES = 'miles',
}

export enum TemperatureUnit {
  CELSIUS = 'celsius',
  FAHRENHEIT = 'fahrenheit',
}

export enum DateFormat {
  MM_DD_YYYY = 'MM/DD/YYYY',
  DD_MM_YYYY = 'DD/MM/YYYY',
  YYYY_MM_DD = 'YYYY-MM-DD',
}

export enum TimeFormat {
  TWELVE_HOUR = '12-hour',
  TWENTY_FOUR_HOUR = '24-hour',
}

export interface GlobalParameters {
  id: string;
  defaultCurrency: Currency;
  decimalPlaces: number; // 0-4
  dateFormat: DateFormat;
  timeFormat: TimeFormat;
  defaultTimezone: string;
  weekStartDay: string; // 'sunday' | 'monday'
  distanceUnit: DistanceUnit;
  temperatureUnit: TemperatureUnit;
  maxCancellationTime: number; // 1-60 minutes
  driverSearchRadius: number; // 1-100 km
  maxWaitTime: number; // 1-60 minutes
  rideRequestTimeout: number; // 10-300 seconds
  allowRideScheduling: boolean;
  allowRideSharing: boolean;
  minDriverRating: number; // 1.0-5.0
  documentExpiryAlert: number; // 1-365 days
  autoApproveDrivers: boolean;
  requireBackgroundCheck: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  enableSmsService: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface GlobalParametersState {
  parameters: GlobalParameters | null;
  loading: boolean;
  error: string | null;
}

// DTO for updating global parameters - all fields are optional
export interface UpdateGlobalParameterDto {
  defaultCurrency?: Currency;
  decimalPlaces?: number; // 0-4
  dateFormat?: DateFormat;
  timeFormat?: TimeFormat;
  defaultTimezone?: string;
  weekStartDay?: 'sunday' | 'monday';
  distanceUnit?: DistanceUnit;
  temperatureUnit?: TemperatureUnit;
  maxCancellationTime?: number; // 1-60 minutes
  driverSearchRadius?: number; // 1-100 km
  maxWaitTime?: number; // 1-60 minutes
  rideRequestTimeout?: number; // 10-300 seconds
  allowRideScheduling?: boolean;
  allowRideSharing?: boolean;
  minDriverRating?: number; // 1.0-5.0
  documentExpiryAlert?: number; // 1-365 days
  autoApproveDrivers?: boolean;
  requireBackgroundCheck?: boolean;
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  pushNotifications?: boolean;
  enableSmsService?: boolean;
}