export interface MaintenanceConfig {
  id: string;
  isEnabled: boolean;
  currentMessage: string;
  allowAdminAccess: boolean;
  whitelistedIps: string[];
  scheduledStartTime: string;
  scheduledEndTime: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaintenanceHistory {
  id: string;
  message: string;
  startTime: string;
  endTime: string;
  reason: string;
  estimatedDurationMinutes: number;
  actualDurationMinutes: number;
  allowAdminAccess: boolean;
  whitelistedIps: string[];
  actualStartTime: string;
  actualEndTime: string;
  isCompleted: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaintenanceState {
  config: MaintenanceConfig | null;
  history: MaintenanceHistory[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateMaintenanceDto {
  message: string;
  startTime: string;
  endTime: string;
  estimatedDurationMinutes: number;
  reason?: string;
  allowAdminAccess?: boolean;
  whitelistedIps?: string[];
}

export interface UpdateMaintenanceConfigDto {
  isEnabled?: boolean;
  currentMessage?: string;
  status?: string;
}