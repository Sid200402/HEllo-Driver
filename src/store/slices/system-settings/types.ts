export interface SystemSetting {
  id: string;
  title: string;
  message: string;
  userSetting: object;
  adminSetting: object;
  mobileSetting: object;
  userDomain: string;
  adminDomain: string;
  mobileDomain: string;
  userMaintenanceMode: boolean;
  adminMaintenanceMode: boolean;
  mobileMaintenanceMode: boolean;
  userLoginLogo?: string;
  adminLoginLogo?: string;
  mobileLoginLogo?: string;
  userRegisterLogo?: string;
  adminRegisterLogo?: string;
  mobileRegisterLogo?: string;
  userLoginBackground?: string;
  adminLoginBackground?: string;
  mobileLoginBackground?: string;
  userRegisterBackground?: string;
  adminRegisterBackground?: string;
  mobileRegisterBackground?: string;
  accountLevel: number;
  multiDeviceLogin: boolean;
  partnerCommissionType: string;
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
  
  // Site Information
  siteTitle: string;
  siteTagline: string;
  siteDescription: string;
  logoLight?: string;
  logoDark?: string;
  favicon?: string;
  defaultLanguage: string;
  
  // Contact Information
  supportEmail: string;
  supportPhone: string;
  companyName: string;
  companyWebsite: string;
  companyAddress: string;
  
  // Social Media Links
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface UpdateSystemSettingDto {
  siteTitle?: string;
  siteTagline?: string;
  siteDescription?: string;
  logoLight?: string;
  logoDark?: string;
  favicon?: string;
  defaultLanguage?: string;
  supportEmail?: string;
  supportPhone?: string;
  companyName?: string;
  companyWebsite?: string;
  companyAddress?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
}

export interface SystemSettingsState {
  settings: SystemSetting | null;
  loading: boolean;
  error: string | null;
}