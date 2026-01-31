import { DashboardLayout } from "@/components/DashboardLayout";
import { FileUpload } from "@/components/FileUpload";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Save } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { uploadFile } from "@/lib/api/upload";

const SiteSettings = () => {
  const { toast } = useToast();
  const [lightLogo, setLightLogo] = useState<string>("");
  const [darkLogo, setDarkLogo] = useState<string>("");
  const [favicon, setFavicon] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const handleUpload = async (file: File) => {
    try {
      const result = await uploadFile(file);
      return {
        success: true,
        data: {
          url: result.url,
          fileName: result.fileName
        }
      };
    } catch (error) {
      throw new Error("Upload failed");
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Here you would save the settings to your backend
      // await saveSettings({ lightLogo, darkLogo, favicon });
      
      toast({
        title: "Settings Saved",
        description: "Site settings have been updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Settings className="w-8 h-8" />
              Site Settings
            </h1>
            <p className="text-muted-foreground mt-2">Manage your site branding and appearance</p>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={saving}
            className="metallic-gradient"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        {/* Logo Settings */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Site Branding</CardTitle>
            <CardDescription>
              Upload your site logos and favicon. These will be displayed across your application.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Light Mode Logo */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Logo (Light Mode)</label>
              <FileUpload
                onUpload={handleUpload}
                onFileUploaded={setLightLogo}
                accept="image/png,image/jpeg,image/svg+xml"
                currentImage={lightLogo}
                placeholder="No file chosen"
                recommendedSize="200x50px PNG with transparency"
              />
            </div>

            {/* Dark Mode Logo */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Logo (Dark Mode)</label>
              <FileUpload
                onUpload={handleUpload}
                onFileUploaded={setDarkLogo}
                accept="image/png,image/jpeg,image/svg+xml"
                currentImage={darkLogo}
                placeholder="Optional: Logo for dark theme"
                recommendedSize="200x50px PNG with transparency"
              />
            </div>

            {/* Favicon */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Favicon</label>
              <FileUpload
                onUpload={handleUpload}
                onFileUploaded={setFavicon}
                accept="image/x-icon,image/png"
                maxSize={1024 * 1024} // 1MB for favicon
                currentImage={favicon}
                placeholder="No favicon chosen"
                recommendedSize="32x32px ICO or PNG"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview Section */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Preview</CardTitle>
            <CardDescription>
              Preview how your logos will appear in the application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Light Theme Preview */}
              <div className="space-y-3">
                <h4 className="font-medium">Light Theme</h4>
                <div className="bg-white p-4 rounded-lg border">
                  {lightLogo ? (
                    <img src={lightLogo} alt="Light logo preview" className="h-12 object-contain" />
                  ) : (
                    <div className="h-12 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-sm">
                      Logo Preview
                    </div>
                  )}
                </div>
              </div>

              {/* Dark Theme Preview */}
              <div className="space-y-3">
                <h4 className="font-medium">Dark Theme</h4>
                <div className="bg-gray-900 p-4 rounded-lg border">
                  {darkLogo ? (
                    <img src={darkLogo} alt="Dark logo preview" className="h-12 object-contain" />
                  ) : lightLogo ? (
                    <img src={lightLogo} alt="Logo preview" className="h-12 object-contain" />
                  ) : (
                    <div className="h-12 bg-gray-800 rounded flex items-center justify-center text-gray-400 text-sm">
                      Logo Preview
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default SiteSettings;