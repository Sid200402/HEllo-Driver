export interface Document {
  documentType: string;
  isVerified: boolean | null;
  uploadDate: string | null;
  documentUrl: string | null;
}

export interface Application {
  accountId: string;
  userId: string;
  loginId: string;
  email: string;
  accountStatus: 'ACTIVE' | 'INACTIVE';
  accountCreatedAt: string;
  driverId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  phone: string;
  address: string;
  pincode: string;
  profilePicture: string | null;
  dateOfBirth: string;
  isVerified: boolean;
  activeStatus: 'ONLINE' | 'OFFLINE';
  driverCreatedAt: string;
  applicationId: string;
  applicationStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  remarks: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  applicationDate: string;
  documents: Document[];
  // Legacy fields for backward compatibility
  applicant?: string;
  documenttype?: string;
  documentstatus?: boolean;
  uploaddate?: string;
  applicationstatus?: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  applicationid?: string;
  driverid?: string;
  userid?: string;
  applicationdate?: string;
  revieweddate?: string | null;
}

export interface ApplicationStats {
  pendingReview: number;
  backgroundChecks: number;
  approvedToday: number;
  documentsPending: number;
}

export interface ApplicationState {
  applications: Application[];
  selectedApplication: Application | null;
  stats: ApplicationStats | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchApplicationsParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
}

export interface UpdateApplicationStatusParams {
  id: string;
  status: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  remarks?: string;
}