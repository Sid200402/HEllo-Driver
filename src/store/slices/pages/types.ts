export interface Page {
  id: string;
  title: string;
  pageType: PageType;
  slug: string;
  description?: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalUrl?: string;
  structuredData?: object;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
  createdAt: string;
  updatedAt: string;
}

export enum PageType {
  ABOUT_US = 'ABOUT_US',
  CONTACT_US = 'CONTACT_US',
  TERMS_CONDITIONS = 'TERMS_CONDITIONS',
  PRIVACY_POLICY = 'PRIVACY_POLICY',
  REFUND_POLICY = 'REFUND_POLICY',
  SHIPPING_POLICY = 'SHIPPING_POLICY',
  FAQ = 'FAQ',
  HELP = 'HELP',
  SUPPORT = 'SUPPORT',
  CAREERS = 'CAREERS',
  PRESS = 'PRESS',
  BLOG = 'BLOG',
  NEWS = 'NEWS',
  EVENTS = 'EVENTS',
  GALLERY = 'GALLERY',
  TESTIMONIALS = 'TESTIMONIALS',
  SERVICES = 'SERVICES',
  PRODUCTS = 'PRODUCTS',
  PRICING = 'PRICING',
  FEATURES = 'FEATURES',
  SECURITY = 'SECURITY',
  DISCLAIMER = 'DISCLAIMER',
  COOKIE_POLICY = 'COOKIE_POLICY',
  ACCESSIBILITY = 'ACCESSIBILITY',
  SITEMAP = 'SITEMAP',
  CUSTOM = 'CUSTOM',
}

export interface PageState {
  pages: Page[];
  selectedPage: Page | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchPagesParams {
  limit?: number;
  offset?: number;
  search?: string;
  status?: string;
  pageType?: PageType;
}

export interface CreatePageParams {
  title: string;
  pageType: PageType;
  description?: string;
  content: string;
  status?: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}

export interface UpdatePageParams {
  id: string;
  title?: string;
  pageType?: PageType;
  description?: string;
  content?: string;
  status?: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}

export interface UpdatePageStatusParams {
  id: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING';
}