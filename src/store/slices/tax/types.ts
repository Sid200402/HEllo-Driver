export interface TaxMaster {
  id: string;
  taxId: string;
  name: string;
  percentage: number;
  description?: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface TaxStats {
  totalTaxRules: number;
  activeRules: number;
  totalTaxCollectedMTD: number;
  avgTaxRate: number;
}

export interface TaxState {
  taxes: TaxMaster[];
  selectedTax: TaxMaster | null;
  stats: TaxStats | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchTaxesParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: ('ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING')[];
}

export interface CreateTaxParams {
  name: string;
  percentage: number;
  description?: string;
}

export interface UpdateTaxParams {
  id: string;
  name?: string;
  percentage?: number;
  description?: string;
}

export interface UpdateTaxStatusParams {
  id: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}