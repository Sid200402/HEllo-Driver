export enum PaymentGatewayProvider {
  RAZORPAY = 'RAZORPAY',
  STRIPE = 'STRIPE',
  PAYPAL = 'PAYPAL',
  PAYTM = 'PAYTM',
  PHONEPE = 'PHONEPE',
  GPAY = 'GPAY',
  AMAZON_PAY = 'AMAZON_PAY',
  CASHFREE = 'CASHFREE',
  INSTAMOJO = 'INSTAMOJO',
  CCAVENUE = 'CCAVENUE',
  MANUAL = 'MANUAL',
  BANK_TRANSFER = 'BANK_TRANSFER',
  CASH = 'CASH',
}

export enum DefaultStatus {
  ACTIVE = 'ACTIVE',
  DEACTIVE = 'DEACTIVE',
  DELETED = 'DELETED',
  PENDING = 'PENDING',
}

export interface PaymentGateway {
  id: string;
  provider: PaymentGatewayProvider;
  isTestMode: boolean;
  currency: string;
  status: DefaultStatus;
  testPublicKey?: string;
  testSecretKey?: string;
  testWebhookSecret?: string;
  testClientId?: string;
  testClientSecret?: string;
  livePublicKey?: string;
  liveSecretKey?: string;
  liveWebhookSecret?: string;
  liveClientId?: string;
  liveClientSecret?: string;
  apiEndpoint?: string;
  merchantId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentHistory {
  id: string;
  transactionId: string;
  amount: number;
  currency: string;
  paymentStatus: 'SUCCESS' | 'FAILED' | 'PENDING';
  paymentType: string;
  paymentMethod: string;
  gatewayName: PaymentGatewayProvider;
  accountId: string;
  description?: string;
  netAmount?: number;
  fees?: number;
  tax?: number;
  createdAt: string;
}

export interface PaymentStats {
  total: { count: number; change: string };
  successful: { count: number; change: string };
  failed: { count: number; change: string };
  pending: { count: number; change: string };
}

export interface PaymentSettings {
  id: string;
  gatewayName: PaymentGatewayProvider;
  minAmount: number;
  maxAmount: number;
  globalPaymentLimit: number;
  enableAutoRefunds: boolean;
  sendEmailNotifications: boolean;
  enableWebhookEvents: boolean;
  webhookUrl: string;
  additionalSettings?: object;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentState {
  gateways: PaymentGateway[];
  payments: PaymentHistory[];
  stats: PaymentStats | null;
  settings: PaymentSettings[];
  loading: boolean;
  error: string | null;
}