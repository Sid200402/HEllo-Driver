export enum EmailTemplateType {
  WELCOME = 'WELCOME',
  PASSWORD_RESET = 'PASSWORD_RESET',
  RIDE_COMPLETED = 'RIDE_COMPLETED',
  PAYMENT_SUCCESSFUL = 'PAYMENT_SUCCESSFUL',
  DRIVER_APPROVED = 'DRIVER_APPROVED',
  ACCOUNT_VERIFICATION = 'ACCOUNT_VERIFICATION',
}

export enum EmailTemplateCategory {
  ONBOARDING = 'ONBOARDING',
  SECURITY = 'SECURITY',
  TRANSACTIONAL = 'TRANSACTIONAL',
  FINANCIAL = 'FINANCIAL',
  DRIVER = 'DRIVER',
}

export interface EmailConfig {
  id: string;
  smtpHost: string;
  smtpPort: number;
  smtpUsername: string;
  smtpPassword: string;
  fromName: string;
  fromEmail: string;
  useSSL: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailTemplate {
  id: string;
  type: EmailTemplateType;
  category: EmailTemplateCategory;
  name: string;
  subject: string;
  htmlBody: string;
  textBody?: string;
  variable1?: string;
  variable2?: string;
  variable3?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailState {
  config: EmailConfig | null;
  templates: EmailTemplate[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface UpdateEmailConfigDto {
  smtpHost?: string;
  smtpPort?: number;
  smtpUsername?: string;
  smtpPassword?: string;
  fromName?: string;
  fromEmail?: string;
  useSSL?: boolean;
}

export interface UpdateEmailTemplateDto {
  name?: string;
  subject?: string;
  htmlBody?: string;
  textBody?: string;
}