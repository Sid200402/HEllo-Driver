export enum ZoneStatus {
  ACTIVE = 'ACTIVE',
  DEACTIVE = 'DEACTIVE',
  DELETED = 'DELETED',
  PENDING = 'PENDING',
}

export interface Zone {
  id: string;
  name: string;
  code: string;
  cityId: string;
  latitude: number;
  longitude: number;
  radius: number;
  boundaries?: string;
  basePrice?: number;
  intercityAllowed?: boolean;
  surgeEnabled?: boolean;
  status: ZoneStatus;
  priority: number;
  createdAt: string;
  updatedAt: string;
  city?: {
    id: string;
    name: string;
  };
}

export interface CreateZoneDto {
  name: string;
  code: string;
  cityId: string;
  latitude: number;
  longitude: number;
  radius: number;
  basePrice?: number;
  boundaries?: string;
  intercityAllowed?: boolean;
  surgeEnabled?: boolean;
  status?: ZoneStatus;
  priority?: number;
}

export interface UpdateZoneDto {
  name?: string;
  code?: string;
  cityId?: string;
  latitude?: number;
  longitude?: number;
  radius?: number;
  basePrice?: number;
  boundaries?: string;
  intercityAllowed?: boolean;
  surgeEnabled?: boolean;
  status?: ZoneStatus;
  priority?: number;
}

export interface ZoneStats {
  totalZones: number;
  zonesThisMonth: number;
  activeZones: number;
  activeZonesThisWeek: number;
  totalDrivers: number;
  onlineDrivers: number;
  avgWaitTime: number;
  waitTimeImprovement: number;
}

export interface ZoneState {
  zones: Zone[];
  stats: ZoneStats | null;
  loading: boolean;
  error: string | null;
}