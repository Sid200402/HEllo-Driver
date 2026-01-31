import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, Monitor, Smartphone, LogOut, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { authAPI, UserProfile, Session } from "@/lib/api/auth";

const Profile = () => {
  const { toast } = useToast();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", loginId: "" });

  useEffect(() => {
    loadProfile();
    loadSessions();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await authAPI.getProfile();
      setProfile(data);
      setFormData({ email: data.email, loginId: data.loginid });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load profile",
        variant: "destructive",
      });
    }
  };

  const loadSessions = async () => {
    try {
      const data = await authAPI.getActiveSessions();
      setSessions(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load sessions",
        variant: "destructive",
      });
    }
  };

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      await authAPI.updateProfile(formData);
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
      loadProfile();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutAll = async () => {
    try {
      await authAPI.logoutAll();
      toast({
        title: "Success",
        description: "Logged out from all devices",
      });
      window.location.href = '/login';
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout from all devices",
        variant: "destructive",
      });
    }
  };

  const getDeviceIcon = (deviceInfo: string) => {
    if (deviceInfo?.toLowerCase().includes('mobile')) {
      return <Smartphone className="w-4 h-4" />;
    }
    return <Monitor className="w-4 h-4" />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <User className="w-8 h-8" />
          <h1 className="text-3xl font-bold metallic-text">Profile</h1>
        </div>

        <Tabs defaultValue="details" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Profile Details</TabsTrigger>
            <TabsTrigger value="sessions">
              Active Sessions ({sessions.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details">
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle>Admin Details</CardTitle>
                <CardDescription>Manage your account information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="loginId">Login ID</Label>
                    <Input
                      id="loginId"
                      value={formData.loginId}
                      onChange={(e) => setFormData({ ...formData, loginId: e.target.value })}
                    />
                  </div>
                </div>
                
                {profile && (
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <Label>User ID</Label>
                      <p className="text-sm text-muted-foreground">{profile.userid}</p>
                    </div>
                    <div>
                      <Label>Role</Label>
                      <p className="text-sm text-muted-foreground">{profile.roles}</p>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <p className="text-sm text-muted-foreground">{profile.status}</p>
                    </div>
                    <div>
                      <Label>Member Since</Label>
                      <p className="text-sm text-muted-foreground">
                        {new Date(profile.createdat).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                )}

                <Button onClick={handleUpdateProfile} disabled={loading} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions">
            <div className="space-y-4">
              {sessions.length > 1 && (
                <Card className="glass-card border-yellow-500/20 bg-yellow-500/5">
                  <CardHeader>
                    <CardTitle className="text-yellow-600 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Multiple Sessions Detected
                    </CardTitle>
                    <CardDescription>
                      You are logged in from {sessions.length} devices. For security, consider logging out from other devices.
                    </CardDescription>
                  </CardHeader>
                </Card>
              )}

              <Card className="glass-card border-white/20">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Session Management</CardTitle>
                    <CardDescription>Manage your active login sessions</CardDescription>
                  </div>
                  <Button 
                    onClick={handleLogoutAll}
                    variant="destructive"
                    className="flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout All Devices
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sessions.map((session) => (
                      <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {getDeviceIcon(session.deviceInfo)}
                          <div>
                            <p className="font-medium">{session.deviceInfo || 'Unknown Device'}</p>
                            <p className="text-sm text-muted-foreground">
                              {session.ipAddress} • Last active: {new Date(session.lastAccessedAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Login: {new Date(session.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Profile;