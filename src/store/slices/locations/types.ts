export interface Country {
  id: string;
  name: string;
  code: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
}

export interface State {
  id: string;
  name: string;
  code: string;
  countryId: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
  country?: Country;
}

export interface City {
  id: string;
  name: string;
  code: string;
  stateId: string;
  countryId: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
  state?: State;
  country?: Country;
}

export interface LocationsState {
  countries: Country[];
  states: State[];
  cities: City[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset?: number;
  };
  countriesPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset?: number;
  };
  statesPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset?: number;
  };
  citiesPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset?: number;
  };
  zoneDropdownPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset?: number;
  };
}

export interface FetchLocationsParams {
  limit?: number;
  page?: number;
  offset?: number;
  keyword?: string;
  status?: ('ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING')[];
  countryId?: string[];
  stateId?: string[];
}

export interface CreateCountryParams {
  name: string;
  code: string;
}

export interface CreateStateParams {
  name: string;
  code: string;
  countryId: string;
}

export interface CreateCityParams {
  name: string;
  code: string;
  stateId: string;
  countryId: string;
}

export interface UpdateCountryParams {
  id: string;
  name?: string;
  code?: string;
}

export interface UpdateStateParams {
  id: string;
  name?: string;
  code?: string;
  countryId?: string;
}

export interface UpdateCityParams {
  id: string;
  name?: string;
  code?: string;
  stateId?: string;
  countryId?: string;
}

export interface UpdateLocationStatusParams {
  id: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}