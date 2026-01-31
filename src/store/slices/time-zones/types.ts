export interface TimeZone {
  id: string;
  name: string;
  timezone: string;
  workingHoursStart: string;
  workingHoursEnd: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}

export interface TimeZoneState {
  timeZones: TimeZone[];
  loading: boolean;
  error: string | null;
}

export interface CreateTimeZoneDto {
  name: string;
  timezone: string;
  workingHoursStart: string;
  workingHoursEnd: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface UpdateTimeZoneDto extends Partial<CreateTimeZoneDto> {}

export interface QueryTimeZoneDto {
  limit?: number;
  offset?: number;
  search?: string;
  status?: string;
}