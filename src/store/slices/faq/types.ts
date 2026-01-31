export interface Faq {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
  order: number;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
  };
}

export interface FaqState {
  faqs: Faq[];
  selectedFaq: Faq | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchFaqsParams {
  limit?: number;
  offset?: number;
  search?: string;
  categoryId?: string;
  status?: string;
}

export interface CreateFaqParams {
  question: string;
  answer: string;
  categoryId: string;
}

export interface UpdateFaqParams {
  id: string;
  question?: string;
  answer?: string;
  categoryId?: string;
}

export interface UpdateFaqStatusParams {
  id: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}