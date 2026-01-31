export interface SmsConfig {
  id: string;
  apiKey: string;
  senderId: string;
  route: string;
  baseUrl: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface UpdateSmsConfigDto {
  apiKey?: string;
  senderId?: string;
  route?: string;
  baseUrl?: string;
  status?: 'ACTIVE' | 'INACTIVE';
}

export interface SmsState {
  config: SmsConfig | null;
  loading: boolean;
  error: string | null;
}