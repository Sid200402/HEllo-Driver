import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, Smartphone, LogOut, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { authAPI, Session } from "@/lib/api/auth";

const Sessions = () => {
  const { toast } = useToast();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      setLoading(true);
      const data = await authAPI.getActiveSessions();
      setSessions(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load sessions",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutSession = async (sessionId: string) => {
    try {
      // If backend supports individual session logout
      await authAPI.logoutSession(sessionId);
      toast({
        title: "Success",
        description: "Session logged out successfully",
      });
      loadSessions();
    } catch (error) {
      toast({
        title: "Error",
        description: "Individual session logout not supported",
        variant: "destructive",
      });
    }
  };

  const handleLogoutAll = async () => {
    try {
      await authAPI.logoutAll();
      toast({
        title: "Success",
        description: "Logged out from all devices",
      });
      // Redirect to login since all sessions are invalidated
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

  const sessionColumns = [
    {
      key: "deviceInfo",
      label: "Device",
      render: (value: string) => (
        <div className="flex items-center gap-2">
          {getDeviceIcon(value)}
          <span className="truncate max-w-xs">{value || 'Unknown Device'}</span>
        </div>
      ),
    },
    { key: "ipAddress", label: "IP Address" },
    {
      key: "lastAccessedAt",
      label: "Last Active",
      render: (value: string) => new Date(value).toLocaleString(),
    },
    {
      key: "createdAt",
      label: "Login Time",
      render: (value: string) => new Date(value).toLocaleString(),
    },
    {
      key: "actions",
      label: "Actions",
      render: (_, session: Session) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleLogoutSession(session.id)}
          className="text-red-600 hover:text-red-700"
        >
          <LogOut className="w-3 h-3 mr-1" />
          Logout
        </Button>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Shield className="w-8 h-8" />
              Active Sessions
            </h1>
            <p className="text-muted-foreground mt-2">Manage your active login sessions</p>
          </div>
          <Button 
            onClick={handleLogoutAll}
            variant="destructive"
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout All Devices
          </Button>
        </div>

        {/* Session Warning */}
        {sessions.length > 1 && (
          <Card className="glass-card border-yellow-500/20 bg-yellow-500/5">
            <CardHeader>
              <CardTitle className="text-yellow-600 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Multiple Sessions Detected
              </CardTitle>
              <CardDescription>
                You are logged in from {sessions.length} devices. For security, consider logging out unused sessions.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* Sessions Table */}
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle>Active Sessions ({sessions.length})</CardTitle>
            <CardDescription>
              These are the devices currently logged into your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={sessionColumns.filter(col => col.key !== 'actions')}
              data={sessions}
              loading={loading}
            />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Sessions;