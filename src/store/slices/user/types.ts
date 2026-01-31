export interface User {
  id: string;
  loginid: string;
  userid: string;
  email: string;
  roles: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED';
  createdat: string;
  updatedat: string;
  firstname: string;
  middlename: string;
  lastname: string;
  phone: string;
  dateofbirth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  profilepicture: string | null;
  bio: string | null;
  address: string | null;
  cityid: string | null;
  isactive: boolean;
  isverified: boolean;
}

// Backend response structure
export interface UserApiResponse {
  account_id: string;
  account_createdAt: string;
  account_updatedAt: string;
  account_loginId: string;
  account_userId: string;
  account_phoneNumber: string;
  account_email: string | null;
  account_roles: string;
  account_status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED';
  userDetail_firstName: string;
  userDetail_middleName: string;
  userDetail_lastName: string;
  userDetail_dateOfBirth: string | null;
  userDetail_gender: 'MALE' | 'FEMALE' | 'OTHER';
  userDetail_profilePicture: string | null;
  userDetail_bio: string | null;
  userDetail_address: string | null;
  userDetail_cityId: string | null;
  userDetail_isActive: boolean;
  userDetail_isVerified: boolean;
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  verifiedUsers: number;
  inactiveUsers: number;
}

export interface UserState {
  users: User[];
  selectedUser: User | null;
  stats: UserStats | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchUsersParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED';
}

export interface UpdateUserStatusParams {
  accountid: string;
  status: 'ACTIVE' | 'DEACTIVE' | 'BLOCKED' | 'DELETED' | 'SUSPENDED';
}

export interface CreateUserParams {
  loginId: string;
  email: string;
  password: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  phone: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  profilePicture?: string;
  bio?: string;
  address?: string;
  cityId?: string;
}

export interface UpdateUserDetailsParams {
  accountid: string;
  data: {
    firstName?: string;
    middleName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: 'MALE' | 'FEMALE' | 'OTHER';
    profilePicture?: string;
    bio?: string;
    address?: string;
    cityId?: string;
    isActive?: boolean;
    isVerified?: boolean;
  };
}