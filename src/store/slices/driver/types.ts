export interface Driver {
  id: string;
  driverid: string;
  firstname: string;
  middlename: string;
  lastname: string;
  email: string;
  phone: string;
  address: string;
  pincode: string;
  profilepicture: string;
  dateofbirth: string;
  vehicle: string;
  license: string;
  totalrides: number;
  earnings: string;
  rating: string;
  activestatus: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK';
  isverified: boolean;
  termsaccepted: boolean;
  status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED';
  accountid: string;
  createdat: string;
}

export interface DriverStats {
  totalDrivers: number;
  activeDrivers: number;
  inactiveDrivers: number;
  suspendedDrivers: number;
}

export interface DriverState {
  drivers: Driver[];
  selectedDriver: Driver | null;
  stats: DriverStats | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchDriversParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK';
}

export interface UpdateDriverStatusParams {
  id: string;
  status: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK';
}

export interface UpdateDriverDetailsParams {
  id: string;
  data: UpdateDriverDetailsDto;
}

export interface UpdateDriverDetailsDto {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  pincode?: string;
  profilePicture?: string;
  dateOfBirth?: string;
  isVerified?: boolean;
  activeStatus?: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK';
}

export interface CreateDriverParams {
  loginId: string;
  email: string;
  password: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  phone: string;
  address?: string;
  pincode?: string;
  profilePicture?: string;
  dateOfBirth?: string;
  activeStatus?: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'BREAK';
  stateId?: string;
  cityId?: string;
  timeZoneId?: string;
  termsAccepted?: boolean;
}