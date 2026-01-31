export interface UpdateConfigDto {
  publicKey?: string;
  secretKey?: string;
  webhookSecret?: string;
  clientId?: string;
  clientSecret?: string;
  currency?: string;
  apiEndpoint?: string;
  merchantId?: string;
}