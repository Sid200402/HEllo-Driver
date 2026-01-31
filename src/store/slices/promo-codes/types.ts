export enum RedemptionStatus {
  APPLIED = 'APPLIED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: string;
  maxUsage: number;
  currentUsage: number;
  minOrderAmount: number | null;
  maxDiscountAmount: number | null;
  expiryDate: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}

export interface PromoCodeStats {
  activePromos: number;
  expiringThisMonth: number;
  totalRedemptions: number;
  redemptionGrowth: number;
  totalDiscountGiven: number;
  activeUsers: number;
}

export interface Redemption {
  id: string;
  promoCode: string;
  userId: string;
  userEmail: string;
  discountAmount: number;
  redeemedAt: string;
  status: RedemptionStatus;
}

export interface PromoCodesState {
  promoCodes: PromoCode[];
  stats: PromoCodeStats;
  redemptions: Redemption[];
  loading: boolean;
  error: string | null;
}

export interface CreatePromoCodeParams {
  code: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  maxUsage: number;
  expiryDate: string;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  targetUserSegment?: string;
}