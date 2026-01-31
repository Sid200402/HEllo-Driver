export interface Category {
  id: string;
  name: string;
  desc?: string;
  icon?: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
}

export interface VehicleType {
  id: string;
  name: string;
  icon?: string;
  minSeats: number;
  maxSeats: number;
  description?: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
}

export interface CarCompany {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
}

export interface MasterDataState {
  categories: Category[];
  vehicleTypes: VehicleType[];
  carCompanies: CarCompany[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchMasterDataParams {
  offset?: number;
  limit?: number;
  search?: string;
  status?: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}

export interface CreateCategoryParams {
  name: string;
  desc?: string;
  icon?: string;
}

export interface CreateVehicleTypeParams {
  name: string;
  icon?: string;
  minSeats: number;
  maxSeats: number;
  description?: string;
}

export interface CreateCarCompanyParams {
  name: string;
  description?: string;
  logo?: string;
}

export interface UpdateCategoryParams {
  id: string;
  name?: string;
  desc?: string;
  icon?: string;
}

export interface UpdateVehicleTypeParams {
  id: string;
  name?: string;
  icon?: string;
  minSeats?: number;
  maxSeats?: number;
  description?: string;
}

export interface UpdateCarCompanyParams {
  id: string;
  name?: string;
  description?: string;
  logo?: string;
}

export interface UpdateStatusParams {
  id: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}