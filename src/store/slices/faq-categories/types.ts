export interface FaqCategory {
  id: string;
  name: string;
  description?: string;
  order: number;
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
  faqCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface FaqCategoryState {
  categories: FaqCategory[];
  selectedCategory: FaqCategory | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchFaqCategoriesParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: string;
}

export interface CreateFaqCategoryParams {
  name: string;
  description?: string;
  order?: number;
}

export interface UpdateFaqCategoryParams {
  id: string;
  name?: string;
  description?: string;
  order?: number;
}

export interface UpdateFaqCategoryStatusParams {
  id: string;
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
}