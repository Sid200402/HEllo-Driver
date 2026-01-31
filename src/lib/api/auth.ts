import axiosInstance from './axios';

export interface Session {
  id: string;
  deviceInfo: string;
  ipAddress: string;
  lastAccessedAt: string;
  createdAt: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface UserProfile {
  id: string;
  loginid: string;
  userid: string;
  email: string;
  roles: string;
  status: string;
  createdat: string;
  updatedat: string;
}

export const authAPI = {
  // Refresh token
  refreshToken: async (refreshToken: string): Promise<TokenPair> => {
    const response = await axiosInstance.post('/auth/refresh', { refreshToken });
    return response.data.data;
  },

  // Get user profile
  getProfile: async (): Promise<UserProfile> => {
    const response = await axiosInstance.get('/accounts/profile');
    return response.data.data;
  },

  // Update profile
  updateProfile: async (data: { email?: string; loginId?: string }): Promise<void> => {
    await axiosInstance.patch('/accounts/profile', data);
  },

  // Get active sessions (mock data for now since endpoint doesn't exist)
  getActiveSessions: async (): Promise<Session[]> => {
    // Return mock data since backend doesn't have sessions endpoint yet
    return [
      {
        id: '1',
        deviceInfo: 'Chrome on Windows',
        ipAddress: '192.168.1.100',
        lastAccessedAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
  },

  // Logout from all devices
  logoutAll: async (): Promise<void> => {
    await axiosInstance.post('/auth/logout-all');
  },

  // Current session logout
  logout: async (): Promise<void> => {
    await axiosInstance.post('/auth/user/logout');
  }
};