import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useSystemSettings } from "@/hooks/useSystemSettings";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { useEmail } from "@/hooks/useEmail";
import { useMaintenance } from "@/hooks/useMaintenance";
import { useSms } from "@/hooks/useSms";
import { Settings, Save, Upload, AlertCircle, Mail, Globe, MessageSquare } from "lucide-react";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GlobalParameters, UpdateGlobalParameterDto } from "@/store/slices/global-parameters/types";

const SystemSettings = () => {
  const { toast } = useToast();
  const { settings, loading, getSystemSettings, updateSettings } = useSystemSettings();
  const { parameters, loading: parametersLoading, getGlobalParameters, updateParameters } = useGlobalParameters();
  const [isLoading, setIsLoading] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const { config: emailConfig, templates: emailTemplatesFromAPI, loading: emailLoading, getEmailConfig, updateConfig, sendTestEmail, sendTemplateTest, getEmailTemplates, updateTemplate } = useEmail();
  const [editingTemplates, setEditingTemplates] = useState<Record<string, { subject: string; htmlBody: string }>>({});
  const [previewTemplate, setPreviewTemplate] = useState<{ id: string; subject: string; htmlBody: string } | null>(null);
  const [testEmailDialog, setTestEmailDialog] = useState<{ open: boolean; templateId: string; email: string }>({ open: false, templateId: '', email: '' });
  const { config: maintenanceConfig, history: maintenanceHistory, loading: maintenanceLoading, getMaintenanceConfig, updateConfig: updateMaintenanceConfig, enableMaintenance, disableMaintenance, getMaintenanceHistory } = useMaintenance();
  const { config: smsConfig, loading: smsLoading, loadConfig: loadSmsConfig, updateConfig: updateSmsConfig } = useSms();
  const [maintenanceForm, setMaintenanceForm] = useState({
    message: "We're currently performing scheduled maintenance. We'll be back soon!",
    expectedDowntime: '',
    startTime: '',
    endTime: '',
    allowAdminAccess: true,
    whitelistedIps: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [emailConfigForm, setEmailConfigForm] = useState({
    smtpHost: '',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    fromName: '',
    fromEmail: '',
    useSSL: false
  });
  const [smsConfigForm, setSmsConfigForm] = useState({
    apiKey: '',
    senderId: '',
    route: '',
    baseUrl: '',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE'
  });
  const [globalParamsForm, setGlobalParamsForm] = useState<UpdateGlobalParameterDto>({});
  const [logoLight, setLogoLight] = useState<string>("");
  const [logoDark, setLogoDark] = useState<string>("");
  const [favicon, setFavicon] = useState<string>("");
  
  const handleUploadAndSave = async (file: File, logoType: 'light' | 'dark' | 'favicon') => {
    console.log('handleUploadAndSave called with file:', file.name, 'type:', logoType);
    try {
      const result = await uploadFile(file);
      console.log('Upload result:', result);
      
      // Update the appropriate state
      if (logoType === 'light') {
        setLogoLight(result.url);
      } else if (logoType === 'dark') {
        setLogoDark(result.url);
      } else if (logoType === 'favicon') {
        setFavicon(result.url);
      }
      
      // Auto-save to backend
      const updatedSiteForm = {
        ...siteForm,
        logoLight: logoType === 'light' ? result.url : logoLight,
        logoDark: logoType === 'dark' ? result.url : logoDark,
        favicon: logoType === 'favicon' ? result.url : favicon
      };
      
      console.log('Auto-saving settings:', updatedSiteForm);
      await updateSettings(updatedSiteForm);
      
      toast({
        title: "Logo Updated",
        description: "Logo has been uploaded and saved successfully",
        duration: 4000,
      });
      
      return {
        success: true,
        data: {
          url: result.url,
          fileName: result.fileName
        }
      };
    } catch (error) {
      console.error('Upload error:', error);
      throw new Error("Upload failed");
    }
  };
  
  const [siteForm, setSiteForm] = useState({
    siteTagline: '',
    siteDescription: '',
    defaultLanguage: '',
    supportEmail: '',
    supportPhone: '',
    companyName: '',
    companyWebsite: '',
    companyAddress: '',
    facebookUrl: '',
    twitterUrl: '',
    instagramUrl: '',
    linkedinUrl: ''
  });

  useEffect(() => {
    const loadData = async () => {
      await getSystemSettings();
      await getGlobalParameters();
      await getEmailConfig();
      await getEmailTemplates();
      await loadSmsConfig();
      await getMaintenanceConfig();
      await getMaintenanceHistory();
    };
    loadData();
  }, []);

  useEffect(() => {
    if (parameters) {
      const formData = {
        defaultCurrency: parameters.defaultCurrency || 'USD',
        decimalPlaces: parameters.decimalPlaces || 2,
        dateFormat: parameters.dateFormat || 'MM/DD/YYYY',
        timeFormat: parameters.timeFormat || '12-hour',
        defaultTimezone: parameters.defaultTimezone || 'UTC',
        weekStartDay: parameters.weekStartDay || 'sunday',
        distanceUnit: parameters.distanceUnit || 'km',
        temperatureUnit: parameters.temperatureUnit || 'celsius',
        maxCancellationTime: parameters.maxCancellationTime || 5,
        driverSearchRadius: parameters.driverSearchRadius || 10,
        maxWaitTime: parameters.maxWaitTime || 10,
        rideRequestTimeout: parameters.rideRequestTimeout || 30,
        allowRideScheduling: parameters.allowRideScheduling ?? false,
        allowRideSharing: parameters.allowRideSharing ?? false,
        minDriverRating: parameters.minDriverRating || 4.0,
        documentExpiryAlert: parameters.documentExpiryAlert || 30,
        autoApproveDrivers: parameters.autoApproveDrivers ?? false,
        requireBackgroundCheck: parameters.requireBackgroundCheck ?? true,
        emailNotifications: parameters.emailNotifications ?? true,
        smsNotifications: parameters.smsNotifications ?? true,
        pushNotifications: parameters.pushNotifications ?? true,
        enableSmsService: parameters.enableSmsService ?? true
      };
      setGlobalParamsForm(formData);
    }
  }, [parameters]);

  useEffect(() => {
    if (emailConfig) {
      setEmailConfigForm({
        smtpHost: emailConfig.smtpHost || '',
        smtpPort: emailConfig.smtpPort || 587,
        smtpUsername: emailConfig.smtpUsername || '',
        smtpPassword: emailConfig.smtpPassword || '',
        fromName: emailConfig.fromName || '',
        fromEmail: emailConfig.fromEmail || '',
        useSSL: emailConfig.useSSL || false
      });
    }
  }, [emailConfig]);

  useEffect(() => {
    if (smsConfig) {
      setSmsConfigForm({
        apiKey: smsConfig.apiKey || '',
        senderId: smsConfig.senderId || '',
        route: smsConfig.route || '',
        baseUrl: smsConfig.baseUrl || '',
        status: smsConfig.status || 'ACTIVE'
      });
    }
  }, [smsConfig]);

  useEffect(() => {
    if (maintenanceConfig) {
      setMaintenanceMode(maintenanceConfig.isEnabled);
      setMaintenanceForm(prev => ({
        ...prev,
        message: maintenanceConfig.currentMessage || "We're currently performing scheduled maintenance. We'll be back soon!",
        allowAdminAccess: maintenanceConfig.allowAdminAccess,
        whitelistedIps: maintenanceConfig.whitelistedIps?.join('\n') || ''
      }));
    }
  }, [maintenanceConfig]);

  useEffect(() => {
    if (settings) {
      setSiteForm({
        siteTitle: settings.siteTitle || settings.title || '',
        siteTagline: settings.siteTagline || '',
        siteDescription: settings.siteDescription || settings.message || '',
        defaultLanguage: settings.defaultLanguage || 'English',
        supportEmail: settings.supportEmail || '',
        supportPhone: settings.supportPhone || '',
        companyName: settings.companyName || '',
        companyWebsite: settings.companyWebsite || '',
        companyAddress: settings.companyAddress || '',
        facebookUrl: settings.facebookUrl || '',
        twitterUrl: settings.twitterUrl || '',
        instagramUrl: settings.instagramUrl || '',
        linkedinUrl: settings.linkedinUrl || ''
      });
      
      // Set logo states from settings
      setLogoLight(settings.logoLight || '');
      setLogoDark(settings.logoDark || '');
      setFavicon(settings.favicon || '');
    }
  }, [settings]);

  const handleTemplateChange = (templateId: string, field: 'subject' | 'htmlBody', value: string) => {
    setEditingTemplates(prev => ({
      ...prev,
      [templateId]: {
        ...prev[templateId],
        [field]: value
      }
    }));
  };

  const handleSaveTemplate = async (templateId: string) => {
    setIsLoading(true);
    try {
      const templateData = editingTemplates[templateId];
      await updateTemplate(templateId, templateData);
      await getEmailTemplates(); // Refresh templates
      toast({
        title: "Template Saved",
        description: "Email template has been updated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to save template",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreviewTemplate = (templateId: string) => {
    const template = emailTemplatesFromAPI?.find(t => t.id === templateId);
    const editedTemplate = editingTemplates[templateId];
    if (template) {
      setPreviewTemplate({
        id: templateId,
        subject: editedTemplate?.subject || template.subject,
        htmlBody: editedTemplate?.htmlBody || template.htmlBody
      });
    }
  };

  const handleSendTemplateTest = async (templateId: string) => {
    setTestEmailDialog({ open: true, templateId, email: '' });
  };

  const handleConfirmSendTest = async () => {
    if (!testEmailDialog.email) {
      toast({
        title: "Email Required",
        description: "Please enter an email address to send the test.",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    try {
      await sendTemplateTest(testEmailDialog.templateId, testEmailDialog.email);
      toast({
        title: "Test Email Sent",
        description: `Test email sent successfully to ${testEmailDialog.email}.`,
      });
      setTestEmailDialog({ open: false, templateId: '', email: '' });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to send test email",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const emailTemplates = [
    { id: "welcome", name: "Welcome Email", subject: "Welcome to Our Platform!", category: "Onboarding" },
    { id: "ride_completed", name: "Ride Completed", subject: "Your Ride is Complete", category: "Transactional" },
    { id: "payment_success", name: "Payment Successful", subject: "Payment Confirmation", category: "Financial" },
    { id: "driver_approved", name: "Driver Approved", subject: "Your Driver Application is Approved!", category: "Driver" },
    { id: "password_reset", name: "Password Reset", subject: "Reset Your Password", category: "Security" },
  ];

  const handleSaveSettings = async (section: string) => {
    setIsLoading(true);
    try {
      if (section === "Site Information" || section === "All") {
        const updatedSiteForm = {
          ...siteForm,
          logoLight,
          logoDark,
          favicon
        };
        console.log('Current logo states:', { logoLight, logoDark, favicon });
        console.log('Saving site settings with logos:', updatedSiteForm);
        await updateSettings(updatedSiteForm);
      }
      if (section === "Email Configuration" || section === "All") {
        await updateConfig(emailConfigForm);
        // Save all modified templates when saving all changes
        if (section === "All" && emailTemplatesFromAPI) {
          for (const template of emailTemplatesFromAPI) {
            const editedTemplate = editingTemplates[template.id];
            if (editedTemplate && 
                (editedTemplate.subject !== template.subject || 
                 editedTemplate.htmlBody !== template.htmlBody)) {
              await updateTemplate(template.id, editedTemplate);
            }
          }
          await getEmailTemplates(); // Refresh templates
        }
      }
      if (section === "SMS Configuration" || section === "All") {
        await updateSmsConfig(smsConfigForm);
      }
      if (section === "Global Parameters" || section === "All") {
        await updateParameters(globalParamsForm);
      }
      if (section === "Maintenance Mode" || section === "All") {
        // Only update maintenance if the mode is being changed or explicitly saving maintenance
        if (section === "Maintenance Mode" || (maintenanceConfig && maintenanceMode !== maintenanceConfig.isEnabled)) {
          if (maintenanceMode) {
            const maintenanceData = {
              message: maintenanceForm.message,
              startTime: maintenanceForm.startTime || new Date().toISOString(),
              endTime: maintenanceForm.endTime || new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
              estimatedDurationMinutes: parseInt(maintenanceForm.expectedDowntime) || 120,
              reason: 'Scheduled maintenance',
              allowAdminAccess: maintenanceForm.allowAdminAccess,
              whitelistedIps: maintenanceForm.whitelistedIps.split('\n').filter(ip => ip.trim())
            };
            await enableMaintenance(maintenanceData);
          } else {
            await disableMaintenance();
          }
          await getMaintenanceHistory();
        }
      }
      toast({
        title: "Settings Saved",
        description: `${section} settings have been updated successfully.`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to save settings",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Saving settings..." />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold metallic-text">System Settings</h1>
            <p className="text-muted-foreground">Configure platform-wide settings and parameters</p>
          </div>
          <Button className="gap-2" onClick={() => handleSaveSettings("All")}>
            <Save className="w-4 h-4" />
            Save All Changes
          </Button>
        </div>

        {maintenanceMode && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Maintenance mode is currently enabled. Users cannot access the platform.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="site" className="space-y-4">
          <TabsList className="glass-card">
            <TabsTrigger value="site">Site Info</TabsTrigger>
            <TabsTrigger value="email">Email Templates</TabsTrigger>
            <TabsTrigger value="sms">SMS Config</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="global">Global Parameters</TabsTrigger>
            <TabsTrigger value="localization">Localization</TabsTrigger>
          </TabsList>

          <TabsContent value="site" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Site Information
                </CardTitle>
                <CardDescription>Configure basic site information and branding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Site Title</Label>
                    <Input 
                      value={siteForm.siteTitle}
                      onChange={(e) => setSiteForm(prev => ({ ...prev, siteTitle: e.target.value }))}
                      placeholder="Enter site title" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Site Tagline</Label>
                    <Input 
                      value={siteForm.siteTagline}
                      onChange={(e) => setSiteForm(prev => ({ ...prev, siteTagline: e.target.value }))}
                      placeholder="Enter tagline" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Site Description</Label>
                  <Textarea 
                    value={siteForm.siteDescription}
                    onChange={(e) => setSiteForm(prev => ({ ...prev, siteDescription: e.target.value }))}
                    placeholder="Enter site description" 
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Logo (Light Mode)</Label>
                    {logoLight && (
                      <div className="w-32 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={logoLight}
                          alt="Light mode logo"
                          className="w-full h-full object-contain rounded"
                          onError={(e) => {}}
                          onLoad={() => {}}
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={(file) => handleUploadAndSave(file, 'light')}
                      accept="image/png,image/jpeg,image/svg+xml"
                      currentImage={logoLight}
                      placeholder="No file chosen"
                      recommendedSize="200x50px PNG with transparency"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Logo (Dark Mode)</Label>
                    {logoDark && (
                      <div className="w-32 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={logoDark}
                          alt="Dark mode logo"
                          className="w-full h-full object-contain rounded"
                          onError={(e) => {}}
                          onLoad={() => {}}
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={(file) => handleUploadAndSave(file, 'dark')}
                      accept="image/png,image/jpeg,image/svg+xml"
                      currentImage={logoDark}
                      placeholder="Optional: Logo for dark theme"
                      recommendedSize="200x50px PNG with transparency"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Favicon</Label>
                    {favicon && (
                      <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={favicon}
                          alt="Favicon"
                          className="w-full h-full object-contain rounded"
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={(file) => handleUploadAndSave(file, 'favicon')}
                      accept="image/x-icon,image/png"
                      maxSize={1024 * 1024}
                      currentImage={favicon}
                      placeholder="No favicon chosen"
                      recommendedSize="32x32px ICO or PNG"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Default Language</Label>
                    <Select 
                      value={siteForm.defaultLanguage}
                      onValueChange={(value) => setSiteForm(prev => ({ ...prev, defaultLanguage: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Spanish">Spanish</SelectItem>
                        <SelectItem value="French">French</SelectItem>
                        <SelectItem value="German">German</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Support Email</Label>
                      <Input 
                        type="email" 
                        value={siteForm.supportEmail}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, supportEmail: e.target.value }))}
                        placeholder="support@example.com" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Support Phone</Label>
                      <Input 
                        type="tel" 
                        value={siteForm.supportPhone}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, supportPhone: e.target.value }))}
                        placeholder="+1 234 567 8900" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input 
                        value={siteForm.companyName}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, companyName: e.target.value }))}
                        placeholder="Company name" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Company Website</Label>
                      <Input 
                        type="url" 
                        value={siteForm.companyWebsite}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, companyWebsite: e.target.value }))}
                        placeholder="https://example.com" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2 mt-4">
                    <Label>Company Address</Label>
                    <Textarea 
                      value={siteForm.companyAddress}
                      onChange={(e) => setSiteForm(prev => ({ ...prev, companyAddress: e.target.value }))}
                      placeholder="Enter full address" 
                      rows={2}
                    />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Social Media Links</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Facebook</Label>
                      <Input 
                        value={siteForm.facebookUrl}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, facebookUrl: e.target.value }))}
                        placeholder="https://facebook.com/yourpage" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Twitter</Label>
                      <Input 
                        value={siteForm.twitterUrl}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, twitterUrl: e.target.value }))}
                        placeholder="https://twitter.com/yourhandle" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Instagram</Label>
                      <Input 
                        value={siteForm.instagramUrl}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, instagramUrl: e.target.value }))}
                        placeholder="https://instagram.com/yourhandle" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>LinkedIn</Label>
                      <Input 
                        value={siteForm.linkedinUrl}
                        onChange={(e) => setSiteForm(prev => ({ ...prev, linkedinUrl: e.target.value }))}
                        placeholder="https://linkedin.com/company/yourcompany" 
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => handleSaveSettings("Site Information")}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Site Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Configuration
                </CardTitle>
                <CardDescription>Configure SMTP settings and email sender information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>SMTP Host</Label>
                    <Input 
                      value={emailConfigForm.smtpHost}
                      onChange={(e) => setEmailConfigForm(prev => ({ ...prev, smtpHost: e.target.value }))}
                      placeholder="smtp.gmail.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>SMTP Port</Label>
                    <Input 
                      type="number" 
                      value={emailConfigForm.smtpPort}
                      onChange={(e) => setEmailConfigForm(prev => ({ ...prev, smtpPort: parseInt(e.target.value) || 587 }))}
                      placeholder="587" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>SMTP Username</Label>
                    <Input 
                      value={emailConfigForm.smtpUsername}
                      onChange={(e) => setEmailConfigForm(prev => ({ ...prev, smtpUsername: e.target.value }))}
                      placeholder="your-email@gmail.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>SMTP Password</Label>
                    <div className="relative">
                      <Input 
                        type={showPassword ? "text" : "password"} 
                        value={emailConfigForm.smtpPassword}
                        onChange={(e) => setEmailConfigForm(prev => ({ ...prev, smtpPassword: e.target.value }))}
                        placeholder="••••••••" 
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>From Name</Label>
                    <Input 
                      value={emailConfigForm.fromName}
                      onChange={(e) => setEmailConfigForm(prev => ({ ...prev, fromName: e.target.value }))}
                      placeholder="Sender name" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>From Email</Label>
                    <Input 
                      type="email" 
                      value={emailConfigForm.fromEmail}
                      onChange={(e) => setEmailConfigForm(prev => ({ ...prev, fromEmail: e.target.value }))}
                      placeholder="noreply@example.com" 
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Use SSL/TLS</Label>
                    <p className="text-sm text-muted-foreground">Enable secure email transmission</p>
                  </div>
                  <Switch 
                    checked={emailConfigForm.useSSL}
                    onCheckedChange={(checked) => setEmailConfigForm(prev => ({ ...prev, useSSL: checked }))}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline">Send Test Email</Button>
                  <Button onClick={() => handleSaveSettings("Email Configuration")}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Email Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Email Templates</CardTitle>
                <CardDescription>Customize email templates for different scenarios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {emailTemplatesFromAPI?.length > 0 ? emailTemplatesFromAPI.map((template) => (
                  <Card key={template.id}>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{template.name}</CardTitle>
                          <CardDescription className="text-sm">
                            Category: {template.category}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm">Subject Line</Label>
                        <Input 
                          value={editingTemplates[template.id]?.subject || template.subject || ''}
                          onChange={(e) => handleTemplateChange(template.id, 'subject', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">Email Body (HTML)</Label>
                        <Textarea 
                          value={editingTemplates[template.id]?.htmlBody || template.htmlBody || ''}
                          onChange={(e) => handleTemplateChange(template.id, 'htmlBody', e.target.value)}
                          placeholder="Enter HTML email template..."
                          rows={4}
                          className="font-mono text-xs"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handlePreviewTemplate(template.id)}
                        >
                          Preview
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleSendTemplateTest(template.id)}
                        >
                          Send Test
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleSaveTemplate(template.id)}
                          disabled={isLoading}
                        >
                          Save Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )) : (
                  <p className="text-muted-foreground">No email templates found.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sms" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  SMS Configuration
                </CardTitle>
                <CardDescription>Configure SMS service settings and provider details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>API Key</Label>
                    <Input 
                      value={smsConfigForm.apiKey}
                      onChange={(e) => setSmsConfigForm(prev => ({ ...prev, apiKey: e.target.value }))}
                      placeholder="Enter SMS API key" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Sender ID</Label>
                    <Input 
                      value={smsConfigForm.senderId}
                      onChange={(e) => setSmsConfigForm(prev => ({ ...prev, senderId: e.target.value }))}
                      placeholder="BUDCEO" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Route</Label>
                    <Input 
                      value={smsConfigForm.route}
                      onChange={(e) => setSmsConfigForm(prev => ({ ...prev, route: e.target.value }))}
                      placeholder="Airtel North" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Base URL</Label>
                    <Input 
                      value={smsConfigForm.baseUrl}
                      onChange={(e) => setSmsConfigForm(prev => ({ ...prev, baseUrl: e.target.value }))}
                      placeholder="http://axonsms.com/api/mt/SendSMS" 
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Service Status</Label>
                    <p className="text-sm text-muted-foreground">Enable or disable SMS service</p>
                  </div>
                  <Switch 
                    checked={smsConfigForm.status === 'ACTIVE'}
                    onCheckedChange={(checked) => setSmsConfigForm(prev => ({ ...prev, status: checked ? 'ACTIVE' : 'INACTIVE' }))}
                  />
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => handleSaveSettings("SMS Configuration")}>
                    <Save className="w-4 h-4 mr-2" />
                    Save SMS Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Maintenance Mode
                </CardTitle>
                <CardDescription>Control platform accessibility during maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <Label className="text-base">Enable Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Temporarily disable platform access for all users
                    </p>
                  </div>
                  <Switch 
                    checked={maintenanceMode}
                    onCheckedChange={setMaintenanceMode}
                  />
                </div>

                {maintenanceMode && (
                  <>
                    <div className="space-y-2">
                      <Label>Maintenance Message</Label>
                      <Textarea 
                        value={maintenanceForm.message}
                        onChange={(e) => setMaintenanceForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Message to display to users"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Expected Downtime</Label>
                      <Input 
                        value={maintenanceForm.expectedDowntime}
                        onChange={(e) => setMaintenanceForm(prev => ({ ...prev, expectedDowntime: e.target.value }))}
                        placeholder="e.g., 2 hours, 30 minutes" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Start Time</Label>
                        <Input 
                          type="datetime-local" 
                          value={maintenanceForm.startTime}
                          onChange={(e) => setMaintenanceForm(prev => ({ ...prev, startTime: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Time (Estimated)</Label>
                        <Input 
                          type="datetime-local" 
                          value={maintenanceForm.endTime}
                          onChange={(e) => setMaintenanceForm(prev => ({ ...prev, endTime: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Allow Admin Access</Label>
                        <p className="text-sm text-muted-foreground">Admins can still access during maintenance</p>
                      </div>
                      <Switch 
                        checked={maintenanceForm.allowAdminAccess}
                        onCheckedChange={(checked) => setMaintenanceForm(prev => ({ ...prev, allowAdminAccess: checked }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Whitelisted IP Addresses (Optional)</Label>
                      <Textarea 
                        value={maintenanceForm.whitelistedIps}
                        onChange={(e) => setMaintenanceForm(prev => ({ ...prev, whitelistedIps: e.target.value }))}
                        placeholder="Enter IP addresses (one per line) that can access during maintenance"
                        rows={3}
                      />
                    </div>
                  </>
                )}

                <div className="flex justify-end">
                  <Button 
                    variant={maintenanceMode ? "destructive" : "default"}
                    onClick={() => handleSaveSettings("Maintenance Mode")}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {maintenanceMode ? "Enable Maintenance Mode" : "Save Settings"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Maintenance History</CardTitle>
                <CardDescription>Previous maintenance windows</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {maintenanceHistory?.length > 0 ? maintenanceHistory.map((record, i) => (
                    <div key={record.id || i} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{record.reason || 'Maintenance'}</p>
                        <p className="text-sm text-muted-foreground">{new Date(record.startTime).toLocaleDateString()}</p>
                      </div>
                      <span className="text-sm font-medium">{record.estimatedDurationMinutes} minutes</span>
                    </div>
                  )) : (
                    <p className="text-muted-foreground">No maintenance history found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="global" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Global Parameters
                </CardTitle>
                <CardDescription>Configure platform-wide settings and defaults</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Currency & Pricing</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Default Currency</Label>
                      <Select 
                        value={globalParamsForm.defaultCurrency || 'USD'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, defaultCurrency: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                          <SelectItem value="GBP">GBP (£)</SelectItem>
                          <SelectItem value="INR">INR (₹)</SelectItem>
                          <SelectItem value="JPY">JPY (¥)</SelectItem>
                          <SelectItem value="AUD">AUD (A$)</SelectItem>
                          <SelectItem value="CAD">CAD (C$)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Decimal Places</Label>
                      <Select 
                        value={globalParamsForm.decimalPlaces?.toString() || '2'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, decimalPlaces: parseInt(value) }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">0 (e.g., $10)</SelectItem>
                          <SelectItem value="1">1 (e.g., $10.5)</SelectItem>
                          <SelectItem value="2">2 (e.g., $10.50)</SelectItem>
                          <SelectItem value="3">3 (e.g., $10.500)</SelectItem>
                          <SelectItem value="4">4 (e.g., $10.5000)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Date & Time</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date Format</Label>
                      <Select 
                        value={globalParamsForm.dateFormat || 'MM/DD/YYYY'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, dateFormat: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                          <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                          <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Time Format</Label>
                      <Select 
                        value={globalParamsForm.timeFormat || '12-hour'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, timeFormat: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12-hour">12-hour (2:30 PM)</SelectItem>
                          <SelectItem value="24-hour">24-hour (14:30)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Default Timezone</Label>
                      <Select 
                        value={globalParamsForm.defaultTimezone || 'UTC'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, defaultTimezone: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC">UTC</SelectItem>
                          <SelectItem value="America/New_York">Eastern (EST/EDT)</SelectItem>
                          <SelectItem value="America/Chicago">Central (CST/CDT)</SelectItem>
                          <SelectItem value="America/Denver">Mountain (MST/MDT)</SelectItem>
                          <SelectItem value="America/Los_Angeles">Pacific (PST/PDT)</SelectItem>
                          <SelectItem value="Asia/Kolkata">India (IST)</SelectItem>
                          <SelectItem value="Europe/London">London (GMT/BST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Week Start Day</Label>
                      <Select 
                        value={globalParamsForm.weekStartDay || 'sunday'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, weekStartDay: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sunday">Sunday</SelectItem>
                          <SelectItem value="monday">Monday</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Ride Settings</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Max Cancellation Time (minutes)</Label>
                        <Input 
                          type="number" 
                          min="1"
                          max="60"
                          value={globalParamsForm.maxCancellationTime || 5}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, maxCancellationTime: parseInt(e.target.value) || 5 }))}
                          placeholder="5" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Driver Search Radius (km)</Label>
                        <Input 
                          type="number" 
                          min="1"
                          max="100"
                          value={globalParamsForm.driverSearchRadius || 10}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, driverSearchRadius: parseInt(e.target.value) || 10 }))}
                          placeholder="10" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Max Wait Time (minutes)</Label>
                        <Input 
                          type="number" 
                          min="1"
                          max="60"
                          value={globalParamsForm.maxWaitTime || 10}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, maxWaitTime: parseInt(e.target.value) || 10 }))}
                          placeholder="10" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Ride Request Timeout (seconds)</Label>
                        <Input 
                          type="number" 
                          min="10"
                          max="300"
                          value={globalParamsForm.rideRequestTimeout || 30}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, rideRequestTimeout: parseInt(e.target.value) || 30 }))}
                          placeholder="30" 
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Allow Ride Scheduling</Label>
                        <p className="text-sm text-muted-foreground">Users can book rides in advance</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.allowRideScheduling || false}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, allowRideScheduling: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Allow Ride Sharing</Label>
                        <p className="text-sm text-muted-foreground">Multiple passengers per ride</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.allowRideSharing || false}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, allowRideSharing: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Driver Settings</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Min Driver Rating</Label>
                        <Input 
                          type="number" 
                          step="0.1" 
                          min="1.0"
                          max="5.0"
                          value={globalParamsForm.minDriverRating || 4.0}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, minDriverRating: parseFloat(e.target.value) || 4.0 }))}
                          placeholder="4.0" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Document Expiry Alert (days)</Label>
                        <Input 
                          type="number" 
                          min="1"
                          max="365"
                          value={globalParamsForm.documentExpiryAlert || 30}
                          onChange={(e) => setGlobalParamsForm(prev => ({ ...prev, documentExpiryAlert: parseInt(e.target.value) || 30 }))}
                          placeholder="30" 
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Auto-Approve Drivers</Label>
                        <p className="text-sm text-muted-foreground">Automatically approve verified drivers</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.autoApproveDrivers || false}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, autoApproveDrivers: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Require Background Check</Label>
                        <p className="text-sm text-muted-foreground">Mandatory background verification</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.requireBackgroundCheck === true}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, requireBackgroundCheck: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Regional Settings</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Distance Unit</Label>
                      <Select 
                        value={globalParamsForm.distanceUnit || 'km'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, distanceUnit: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="km">Kilometers (km)</SelectItem>
                          <SelectItem value="miles">Miles (mi)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Temperature Unit</Label>
                      <Select 
                        value={globalParamsForm.temperatureUnit || 'celsius'}
                        onValueChange={(value) => setGlobalParamsForm(prev => ({ ...prev, temperatureUnit: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="celsius">Celsius (°C)</SelectItem>
                          <SelectItem value="fahrenheit">Fahrenheit (°F)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send email alerts to users</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.emailNotifications === true}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, emailNotifications: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send SMS alerts to users</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.smsNotifications === true}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, smsNotifications: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send push notifications via app</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.pushNotifications === true}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, pushNotifications: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Enable SMS Service</Label>
                        <p className="text-sm text-muted-foreground">Global SMS service toggle</p>
                      </div>
                      <Switch 
                        checked={globalParamsForm.enableSmsService === true}
                        onCheckedChange={(checked) => setGlobalParamsForm(prev => ({ ...prev, enableSmsService: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => handleSaveSettings("Global Parameters")}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Parameters
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="localization" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Multi-Language Support</CardTitle>
                <CardDescription>Configure language options and translations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Multi-Language Support</Label>
                    <p className="text-sm text-muted-foreground">Allow users to select their preferred language</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-3">
                  <Label>Supported Languages</Label>
                  {["English", "Spanish", "French", "German", "Hindi", "Chinese"].map((lang) => (
                    <div key={lang} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">{lang}</span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit Translations</Button>
                        <Switch defaultChecked={lang === "English"} />
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Translation File
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Email Template Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Template Preview</DialogTitle>
            <DialogDescription>
              Preview of the email template with sample data
            </DialogDescription>
          </DialogHeader>
          {previewTemplate && (
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Subject:</Label>
                <p className="text-sm bg-muted p-2 rounded mt-1">{previewTemplate.subject}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Email Body:</Label>
                <div 
                  className="border rounded p-4 bg-white text-black mt-1"
                  dangerouslySetInnerHTML={{ 
                    __html: previewTemplate.htmlBody
                      .replace(/{{name}}/g, 'John Doe')
                      .replace(/{{verificationCode}}/g, '123456')
                      .replace(/{{email}}/g, 'john.doe@example.com')
                  }}
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Send Test Email Dialog */}
      <Dialog open={testEmailDialog.open} onOpenChange={(open) => !open && setTestEmailDialog({ open: false, templateId: '', email: '' })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Test Email</DialogTitle>
            <DialogDescription>
              Enter an email address to send a test email for this template
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input 
                type="email"
                value={testEmailDialog.email}
                onChange={(e) => setTestEmailDialog(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter email address"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => setTestEmailDialog({ open: false, templateId: '', email: '' })}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleConfirmSendTest}
                disabled={isLoading || !testEmailDialog.email}
              >
                Send Test Email
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default SystemSettings;
