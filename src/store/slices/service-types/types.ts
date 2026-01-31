export interface ServiceType {
  id: string;
  serviceTypeId: string;
  name: 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY';
  description?: string;
  icon?: string;
  baseFare: number;
  dayStartTime?: string;
  nightStartTime?: string;
  oneWayMultiplier?: number;
  twoWayMultiplier?: number;
  availability: 'ALL_REGIONS' | 'SPECIFIC_CITIES';
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
    baseFare: number;
  };
  vehicleType?: {
    id: string;
    name: string;
    priceMultiplier: number;
  };
}

export interface ServiceTypeStats {
  totalServices: number;
  activeServices: number;
  categories: number;
  avgBaseFare: number;
}

export interface City {
  id: string;
  name: string;
}

export interface ServiceTypeState {
  serviceTypes: ServiceType[];
  selectedServiceType: ServiceType | null;
  stats: ServiceTypeStats | null;
  cities: City[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchServiceTypesParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: ('ACTIVE' | 'INACTIVE' | 'DELETED')[];
  name?: ('HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY')[];
  availability?: ('ALL_REGIONS' | 'SPECIFIC_CITIES')[];
}

export interface Category {
  id: string;
  name: string;
}

export interface VehicleType {
  id: string;
  name: string;
  minSeats: number;
  maxSeats: number;
}

export interface CreateServiceTypeParams {
  name: 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY';
  description?: string;
  icon?: string;
  baseFare?: number;
  dayStartTime?: string;
  nightStartTime?: string;
  oneWayMultiplier?: number;
  twoWayMultiplier?: number;
  availability?: 'ALL_REGIONS' | 'SPECIFIC_CITIES';
  cityIds?: string[];
}

export interface UpdateServiceTypeParams {
  id: string;
  name?: 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY';
  description?: string;
  icon?: string;
  baseFare?: number;
  dayStartTime?: string;
  nightStartTime?: string;
  oneWayMultiplier?: number;
  twoWayMultiplier?: number;
  availability?: 'ALL_REGIONS' | 'SPECIFIC_CITIES';
  cityIds?: string[];
}

export interface UpdateServiceTypeStatusParams {
  id: string;
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
}