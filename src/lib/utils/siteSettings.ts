import axiosInstance from '@/lib/api/axios';
import { ADMIN_ENDPOINTS } from '@/lib/api/constants';

interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  favicon: string;
  logoLight: string;
  logoDark: string;
}

export const loadSiteSettings = async (): Promise<SiteSettings | null> => {
  try {
    const response = await axiosInstance.get(ADMIN_ENDPOINTS.SETTINGS.GET_ALL);
    const settings = response.data.data?.[0] || response.data.result?.[0];
    
    if (settings) {
      // Update document title
      document.title = settings.siteTitle || 'Admin Portal - Management System';
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', settings.siteDescription || 'Secure admin panel for managing users, drivers, rides, and platform operations');
      }
      
      // Update favicon
      if (settings.favicon) {
        let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
        if (!favicon) {
          favicon = document.createElement('link');
          favicon.rel = 'icon';
          document.head.appendChild(favicon);
        }
        favicon.href = settings.favicon;
      }
      
      // Update Open Graph meta tags
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', settings.siteTitle || 'Admin Portal - Management System');
      }
      
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', settings.siteDescription || 'Secure admin panel for managing users, drivers, rides, and platform operations');
      }
      
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage && settings.logoLight) {
        ogImage.setAttribute('content', settings.logoLight);
      }
      
      // Update Twitter meta tags
      const twitterImage = document.querySelector('meta[name="twitter:image"]');
      if (twitterImage && settings.logoLight) {
        twitterImage.setAttribute('content', settings.logoLight);
      }
      
      return {
        siteTitle: settings.siteTitle,
        siteDescription: settings.siteDescription,
        favicon: settings.favicon,
        logoLight: settings.logoLight,
        logoDark: settings.logoDark
      };
    }
  } catch (error) {
    console.error('Failed to load site settings:', error);
  }
  
  return null;
};