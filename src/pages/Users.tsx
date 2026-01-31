import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { UserViewDialog } from "@/components/UserViewDialog";
import { UserEditDialog } from "@/components/UserEditDialog";
import { UserStatusDialog } from "@/components/UserStatusDialog";
import { UserAddDialog } from "@/components/UserAddDialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Users as UsersIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUsers } from "@/hooks/useUsers";
import { useEffect, useState } from "react";
import { User, CreateUserParams } from "@/store/slices/user/types";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const { toast } = useToast();
  const { users, stats, loading, error, pagination, getUsers, updateStatus, updateDetails, getStats, createNewUser } = useUsers();
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [statusUser, setStatusUser] = useState<User | null>(null);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('ACTIVE');

  useEffect(() => {
    getUsers({ offset: 0, limit: 10, status: statusFilter === 'ALL' ? undefined : statusFilter });
    getStats();
    // Make handleStatusChange available globally for DataTable
    (window as any).handleUserStatusChange = handleUserStatusChange;
    
    return () => {
      delete (window as any).handleUserStatusChange;
    };
  }, [statusFilter]);



  const navigate = useNavigate();

  const columns = [
    { key: "userid", label: "User ID" },
    {
      key: "profilepicture",
      label: "Photo",
      render: (value: string) => (
        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
          {value ? (
            <img 
              src={value} 
              alt="User" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/placeholder-avatar.png';
              }}
            />
          ) : (
            <div className="w-full h-full bg-gray-600 flex items-center justify-center text-xs text-gray-400">
              No Photo
            </div>
          )}
        </div>
      )
    },
    { 
      key: "name", 
      label: "Name",
      render: (value: any, user: any) => `${user.firstname || ''} ${user.lastname || ''}`.trim()
    },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "gender", label: "Gender" },
    { key: "roles", label: "Role" },
    { key: "totalrides", label: "Total Rides" },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const handleEdit = (user: User) => {
    setEditUser(user);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = async (accountid: string, data: any) => {
    try {
      await updateDetails({ accountid, data });
      toast({
        title: "User Updated",
        description: "User details have been updated successfully",
      });
      getUsers({ offset: 0, limit: 10 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update user details",
        variant: "destructive",
      });
    }
  };

  const handleUserStatusChange = (user: User) => {
    const newStatus = user.status === 'ACTIVE' ? 'DEACTIVE' : 'ACTIVE';
    handleStatusUpdate(user.id, newStatus);
  };

  const handleStatusUpdate = async (accountid: string, status: string) => {
    try {
      await updateStatus({ accountid, status: status as any });
      toast({
        title: "Status Updated",
        description: `User status has been updated to ${status}`,
      });
      getUsers({ offset: 0, limit: 10 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update user status",
        variant: "destructive",
      });
    }
  };

  const handleView = (user: User) => {
    navigate(`/dashboard/users/${user.id}`);
  };

  const handleSaveAdd = async (userData: CreateUserParams) => {
    try {
      await createNewUser(userData);
      toast({
        title: "User Created",
        description: "New user has been created successfully",
      });
      setIsAddDialogOpen(false);
      getUsers({ offset: 0, limit: 10 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create user",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (user: any) => {
    if (user.status === 'DELETED') return;
    
    try {
      await handleStatusUpdate(user.id, 'DELETED');
    } catch (error) {
      // Error handling is done in handleStatusUpdate
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <UsersIcon className="w-8 h-8" />
              Users Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage all registered users</p>
          </div>
          <Button className="metallic-gradient" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Users</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalUsers || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Active Users</p>
            <p className="text-2xl font-bold mt-1 text-green-400">
              {stats?.activeUsers || 0}
            </p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Inactive Users</p>
            <p className="text-2xl font-bold mt-1 text-red-400">
              {stats?.inactiveUsers || 0}
            </p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={users}
          searchPlaceholder="Search users by name, email, or phone..."
          onView={handleView}
          loading={loading}
          customFilters={
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 glass-card border-white/20">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="glass-card border-white/20">
                <SelectItem value="ALL">All Status</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="DEACTIVE">Deactive</SelectItem>
                <SelectItem value="BLOCKED">Blocked</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="DELETED">Deleted</SelectItem>
              </SelectContent>
            </Select>
          }
        />

        <UserAddDialog
          open={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onSave={handleSaveAdd}
          loading={loading}
        />

        <UserEditDialog
          user={editUser}
          open={isEditDialogOpen}
          onClose={() => setIsEditDialogOpen(false)}
          onSave={handleSaveEdit}
        />

        <UserStatusDialog
          user={statusUser}
          open={isStatusDialogOpen}
          onClose={() => setIsStatusDialogOpen(false)}
          onSave={handleStatusUpdate}
        />
      </div>
    </DashboardLayout>
  );
};

export default Users;Users;Users;Users;
