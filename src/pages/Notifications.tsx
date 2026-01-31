import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Bell, Plus, Send, Settings } from "lucide-react";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const Notifications = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const mockNotifications = [
    { 
      id: 1, 
      title: "New Feature Launch", 
      message: "Check out our new ride scheduling feature!",
      target: "All Users",
      sent: "2025-01-08 10:00 AM",
      delivered: 15847,
      opened: 8923,
      status: "Sent"
    },
    { 
      id: 2, 
      title: "Driver Incentive Program", 
      message: "Earn bonus for completing 50 rides this week",
      target: "All Drivers",
      sent: "2025-01-08 09:00 AM",
      delivered: 4523,
      opened: 3204,
      status: "Sent"
    },
    { 
      id: 3, 
      title: "Maintenance Notice", 
      message: "System maintenance scheduled for tonight",
      target: "All Users",
      sent: "Scheduled",
      delivered: 0,
      opened: 0,
      status: "Scheduled"
    },
  ];

  const templates = [
    { id: 1, name: "Welcome Message", category: "Onboarding", usage: 234 },
    { id: 2, name: "Ride Completed", category: "Transactional", usage: 15847 },
    { id: 3, name: "Payment Success", category: "Transactional", usage: 12543 },
    { id: 4, name: "Promotional Offer", category: "Marketing", usage: 5678 },
  ];

  const handleSend = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsDialogOpen(false);
      toast({
        title: "Notification Sent",
        description: "Push notification has been sent successfully.",
      });
    }, 2000);
  };

  const handleSaveConfig = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsConfigOpen(false);
      toast({
        title: "Configuration Saved",
        description: "Firebase settings have been updated.",
      });
    }, 2000);
  };

  const notificationColumns = [
    { key: "title", label: "Title" },
    { key: "message", label: "Message" },
    { 
      key: "target", 
      label: "Target Audience",
      render: (row: any) => <Badge variant="outline">{row.target}</Badge>
    },
    { key: "sent", label: "Sent Time" },
    { 
      key: "delivered", 
      label: "Delivered",
      render: (row: any) => <span className="text-green-600 font-medium">{row.delivered.toLocaleString()}</span>
    },
    { 
      key: "opened", 
      label: "Opened",
      render: (row: any) => <span className="text-blue-600 font-medium">{row.opened.toLocaleString()}</span>
    },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => (
        <Badge variant={row.status === "Sent" ? "default" : "secondary"}>
          {row.status}
        </Badge>
      )
    },
  ];

  const templateColumns = [
    { key: "name", label: "Template Name" },
    { 
      key: "category", 
      label: "Category",
      render: (row: any) => <Badge variant="outline">{row.category}</Badge>
    },
    { key: "usage", label: "Usage Count" },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Sending notification..." />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold metallic-text">Notification Management</h1>
            <p className="text-muted-foreground">Send push notifications and manage Firebase configuration</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isConfigOpen} onOpenChange={setIsConfigOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Settings className="w-4 h-4" />
                  Firebase Config
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Firebase Configuration</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Tabs defaultValue="android">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="android">Android</TabsTrigger>
                      <TabsTrigger value="ios">iOS</TabsTrigger>
                    </TabsList>
                    <TabsContent value="android" className="space-y-4">
                      <div className="space-y-2">
                        <Label>Server Key</Label>
                        <Input type="password" placeholder="Enter Firebase Server Key" />
                      </div>
                      <div className="space-y-2">
                        <Label>Sender ID</Label>
                        <Input placeholder="Enter Sender ID" />
                      </div>
                      <div className="space-y-2">
                        <Label>Project ID</Label>
                        <Input placeholder="Enter Project ID" />
                      </div>
                    </TabsContent>
                    <TabsContent value="ios" className="space-y-4">
                      <div className="space-y-2">
                        <Label>APNs Key</Label>
                        <Input type="password" placeholder="Enter APNs Authentication Key" />
                      </div>
                      <div className="space-y-2">
                        <Label>Key ID</Label>
                        <Input placeholder="Enter Key ID" />
                      </div>
                      <div className="space-y-2">
                        <Label>Team ID</Label>
                        <Input placeholder="Enter Team ID" />
                      </div>
                      <div className="space-y-2">
                        <Label>Bundle ID</Label>
                        <Input placeholder="Enter Bundle ID" />
                      </div>
                    </TabsContent>
                  </Tabs>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Test Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label>Test Device Token</Label>
                        <Input placeholder="Enter device token to test" />
                      </div>
                      <Button variant="outline" className="w-full">Send Test Notification</Button>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsConfigOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveConfig}>Save Configuration</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Notification
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Push Notification</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Notification Title</Label>
                    <Input placeholder="Enter notification title" />
                  </div>

                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea placeholder="Enter notification message" rows={4} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Target Audience</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select audience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all_users">All Users</SelectItem>
                          <SelectItem value="all_drivers">All Drivers</SelectItem>
                          <SelectItem value="active_users">Active Users (Last 7 Days)</SelectItem>
                          <SelectItem value="new_users">New Users (Last 30 Days)</SelectItem>
                          <SelectItem value="city">Specific City</SelectItem>
                          <SelectItem value="custom">Custom Segment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select defaultValue="normal">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Advanced Options</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label>Deep Link URL (Optional)</Label>
                        <Input placeholder="myapp://page" />
                      </div>
                      <div className="space-y-2">
                        <Label>Image URL (Optional)</Label>
                        <Input placeholder="https://example.com/image.jpg" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Schedule for Later</Label>
                        <Switch />
                      </div>
                      <div className="space-y-2">
                        <Label>Schedule Date & Time</Label>
                        <Input type="datetime-local" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-sm">Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-background rounded-lg p-4 shadow-lg border">
                        <div className="flex items-start gap-3">
                          <Bell className="w-6 h-6 text-primary mt-1" />
                          <div className="flex-1">
                            <p className="font-semibold">Notification Title</p>
                            <p className="text-sm text-muted-foreground mt-1">
                              Your notification message will appear here...
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSend} className="gap-2">
                      <Send className="w-4 h-4" />
                      Send Notification
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">20,370</div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Delivered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">19,823</div>
              <p className="text-xs text-muted-foreground">97.3% delivery rate</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Opened</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">12,127</div>
              <p className="text-xs text-muted-foreground">61.2% open rate</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">1</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="history">
          <TabsList className="glass-card">
            <TabsTrigger value="history">Notification History</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="segments">User Segments</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Delivery History</CardTitle>
                <CardDescription>Track all sent notifications and their performance</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={notificationColumns}
                  data={mockNotifications}
                  onView={(row) => toast({ title: "View Details", description: `Viewing notification: ${row.title}` })}
                  onDelete={(row) => toast({ title: "Delete", description: `Deleted notification: ${row.title}` })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Notification Templates</CardTitle>
                <CardDescription>Reusable notification templates for common scenarios</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={templateColumns}
                  data={templates}
                  onEdit={(row) => toast({ title: "Edit Template", description: `Editing ${row.name}` })}
                  onDelete={(row) => toast({ title: "Delete Template", description: `Deleted ${row.name}` })}
                  onView={(row) => toast({ title: "Use Template", description: `Using ${row.name}` })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="segments">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Active Users", "New Users", "Inactive Users", "Premium Users", "Drivers Only", "City-Specific"].map((segment) => (
                <Card key={segment} className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{segment}</CardTitle>
                    <CardDescription>
                      {segment === "Active Users" && "Users active in the last 7 days"}
                      {segment === "New Users" && "Users registered in the last 30 days"}
                      {segment === "Inactive Users" && "Users inactive for 30+ days"}
                      {segment === "Premium Users" && "Users with premium subscription"}
                      {segment === "Drivers Only" && "All registered drivers"}
                      {segment === "City-Specific" && "Target specific city users"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">
                      {Math.floor(Math.random() * 10000 + 1000).toLocaleString()}
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Send to Segment
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
