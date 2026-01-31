export interface Ride {
  ride_id: string;
  ride_rideId: string;
  ride_createdAt: string;
  ride_userAccountId: string;
  ride_driverAccountId: string | null;
  ride_pickupLocation: string;
  ride_dropoffLocation: string;
  ride_status: 'REQUESTED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  ride_estimatedFare: string;
  ride_actualFare: string | null;
  ride_distance: string;
  ride_completedAt: string | null;
  ride_cancellationReason: string | null;
  user_userId: string;
  driver_firstName: string | null;
  driver_lastName: string | null;
  driver_phone: string | null;
}

export interface RideStats {
  totalRides: number;
  completed: number;
  ongoing: number;
  pending: number;
  cancelled: number;
}

export interface RideState {
  rides: Ride[];
  selectedRide: Ride | null;
  stats: RideStats | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FetchRidesParams {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: 'REQUESTED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

export interface UpdateRideStatusParams {
  id: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  cancellationReason?: string;
}