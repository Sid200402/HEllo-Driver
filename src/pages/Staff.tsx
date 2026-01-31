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
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { UserPlus, Shield, Activity } from "lucide-react";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const Staff = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const mockStaff = [
    { id: 1, name: "John Manager", email: "john@admin.com", role: "Manager", department: "Operations", status: "Active", lastLogin: "2025-01-08 10:30 AM" },
    { id: 2, name: "Sarah Support", email: "sarah@admin.com", role: "Support Agent", department: "Customer Service", status: "Active", lastLogin: "2025-01-08 11:45 AM" },
    { id: 3, name: "Mike Admin", email: "mike@admin.com", role: "Super Admin", department: "IT", status: "Active", lastLogin: "2025-01-08 09:15 AM" },
    { id: 4, name: "Lisa Viewer", email: "lisa@admin.com", role: "Viewer", department: "Analytics", status: "Inactive", lastLogin: "2025-01-05 03:20 PM" },
  ];

  const mockActivityLogs = [
    { id: 1, staff: "John Manager", action: "Updated user profile", module: "Users", timestamp: "2025-01-08 10:35 AM", ip: "192.168.1.100" },
    { id: 2, staff: "Sarah Support", action: "Resolved support ticket #1234", module: "Support", timestamp: "2025-01-08 11:50 AM", ip: "192.168.1.101" },
    { id: 3, staff: "Mike Admin", action: "Changed commission rate", module: "Commission", timestamp: "2025-01-08 09:20 AM", ip: "192.168.1.102" },
  ];

  const permissions = {
    "User Management": ["View Users", "Edit Users", "Delete Users", "Block Users"],
    "Driver Management": ["View Drivers", "Approve Drivers", "Edit Drivers", "Delete Drivers"],
    "Ride Management": ["View Rides", "Cancel Rides", "Refund Rides"],
    "Financial": ["View Reports", "Edit Commission", "Manage Wallet", "Process Refunds"],
    "System": ["System Settings", "Manage Staff", "View Logs", "Backup Data"],
  };

  const handleSaveStaff = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsDialogOpen(false);
      toast({
        title: "Staff Member Added",
        description: "New staff member has been created successfully.",
      });
    }, 2000);
  };

  const staffColumns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { 
      key: "role", 
      label: "Role",
      render: (row: any) => <Badge variant="outline">{row.role}</Badge>
    },
    { key: "department", label: "Department" },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => (
        <Badge variant={row.status === "Active" ? "default" : "secondary"}>
          {row.status}
        </Badge>
      )
    },
    { key: "lastLogin", label: "Last Login" },
  ];

  const activityColumns = [
    { key: "staff", label: "Staff Member" },
    { key: "action", label: "Action" },
    { key: "module", label: "Module" },
    { key: "timestamp", label: "Timestamp" },
    { key: "ip", label: "IP Address" },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Saving staff data..." />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold metallic-text">Staff Management</h1>
            <p className="text-muted-foreground">Manage staff accounts, roles, and permissions</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <UserPlus className="w-4 h-4" />
                Add Staff Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Staff Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="Enter full name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" placeholder="email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input placeholder="+1 234 567 8900" />
                  </div>
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="operations">Operations</SelectItem>
                        <SelectItem value="customer">Customer Service</SelectItem>
                        <SelectItem value="it">IT</SelectItem>
                        <SelectItem value="analytics">Analytics</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="super_admin">Super Admin</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="support">Support Agent</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select defaultValue="active">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Permissions</h3>
                  </div>
                  {Object.entries(permissions).map(([category, perms]) => (
                    <Card key={category}>
                      <CardHeader>
                        <CardTitle className="text-sm">{category}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {perms.map((perm) => (
                          <div key={perm} className="flex items-center space-x-2">
                            <Checkbox id={perm} />
                            <label htmlFor={perm} className="text-sm cursor-pointer">
                              {perm}
                            </label>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSaveStaff}>Create Staff Member</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="staff" className="space-y-4">
          <TabsList className="glass-card">
            <TabsTrigger value="staff">Staff Members</TabsTrigger>
            <TabsTrigger value="activity">Activity Logs</TabsTrigger>
            <TabsTrigger value="roles">Role Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="staff" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStaff.length}</div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Active</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-500">
                    {mockStaff.filter(s => s.status === "Active").length}
                  </div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Departments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Roles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4</div>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Staff Directory</CardTitle>
                <CardDescription>Manage staff accounts and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={staffColumns}
                  data={mockStaff}
                  onEdit={(row) => toast({ title: "Edit Staff", description: `Editing ${row.name}` })}
                  onDelete={(row) => toast({ title: "Delete Staff", description: `Deleted ${row.name}` })}
                  onView={(row) => toast({ title: "View Staff", description: `Viewing ${row.name}` })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Activity Logs
                </CardTitle>
                <CardDescription>Track all staff actions and system changes</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={activityColumns}
                  data={mockActivityLogs}
                  onView={(row) => toast({ title: "View Log Details", description: `Viewing activity log #${row.id}` })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Super Admin", "Manager", "Support Agent", "Viewer"].map((role) => (
                <Card key={role} className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{role}</CardTitle>
                    <CardDescription>
                      {role === "Super Admin" && "Full system access and control"}
                      {role === "Manager" && "Manage operations and staff"}
                      {role === "Support Agent" && "Handle customer support"}
                      {role === "Viewer" && "Read-only access to reports"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full">Edit Permissions</Button>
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

export default Staff;
