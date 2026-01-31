import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { DriverEditDialog } from "@/components/DriverEditDialog";
import { DriverStatusDialog } from "@/components/DriverStatusDialog";
import { DriverAddDialog } from "@/components/DriverAddDialog";
import { Button } from "@/components/ui/button";
import { Plus, Car } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useDrivers } from "@/hooks/useDrivers";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Driver } from "@/store/slices/driver/types";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";

const Drivers = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { drivers, stats, loading, error, pagination, getDrivers, updateActiveStatus, updateStatus, updateVerified, updateDetails, getStats, createNewDriver } = useDrivers();
  const [editDriver, setEditDriver] = useState<Driver | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [statusDriver, setStatusDriver] = useState<Driver | null>(null);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  const { formatCurrencyValue, formatDateValue, getGlobalParameters, parameters } = useGlobalParameters();

  useEffect(() => {
    // Ensure global parameters are loaded
    if (!parameters) {
      getGlobalParameters();
    }
    
    getDrivers({ offset: 0, limit: 10 });
    getStats();
    // Make handleStatusChange available globally for DataTable
    (window as any).handleStatusChange = handleStatusChange;
    
    return () => {
      delete (window as any).handleStatusChange;
    };
  }, []);

  const columns = [
    { key: "driverid", label: "Driver ID" },
    {
      key: "profilepicture",
      label: "Photo",
      render: (value: string) => (
        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
          {value ? (
            <img 
              src={value} 
              alt="Driver" 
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
      render: (value: any, driver: any) => `${driver.firstname} ${driver.middlename ? driver.middlename + ' ' : ''}${driver.lastname}`
    },
    { key: "phone", label: "Phone" },
    { key: "totalrides", label: "Total Rides" },
    { 
      key: "earnings", 
      label: "Earnings",
      render: (value: string) => formatCurrencyValue(parseFloat(value || '0'))
    },
    { 
      key: "rating", 
      label: "Rating",
      render: (value: string) => `${parseFloat(value || '0').toFixed(1)} ⭐`
    },
    { 
      key: "createdat", 
      label: "Joined Date",
      render: (value: string) => formatDateValue(value)
    },
    {
      key: "activestatus",
      label: "Active Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ONLINE' ? 'bg-green-500/20 text-green-400' : 
            value === 'BUSY' ? 'bg-yellow-500/20 text-yellow-400' :
            value === 'BREAK' ? 'bg-blue-500/20 text-blue-400' :
            'bg-gray-500/20 text-gray-400'}
        `}>
          {value}
        </span>
      ),
    },
    {
      key: "status",
      label: "Account Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            value === 'DELETED' ? 'bg-red-500/20 text-red-400' :
            value === 'BLOCKED' ? 'bg-orange-500/20 text-orange-400' :
            'bg-purple-500/20 text-purple-400'}
        `}>
          {value}
        </span>
      ),
    },
    {
      key: "isverified",
      label: "Verified",
      render: (value: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value ? 'bg-blue-500/20 text-blue-400' : 'bg-red-500/20 text-red-400'}
        `}>
          {value ? 'Verified' : 'Not Verified'}
        </span>
      ),
    },
  ];

  const handleEdit = (driver: Driver) => {
    setEditDriver(driver);
    setIsEditDialogOpen(true);
  };

  const handleView = (driver: Driver) => {
    navigate(`/dashboard/drivers/${driver.accountid}`);
  };

  const handleSaveEdit = async (accountid: string, data: any) => {
    try {
      await updateDetails({ accountid, data });
      toast({
        title: "Driver Updated",
        description: "Driver details have been updated successfully",
      });
      getDrivers({ offset: 0, limit: 10 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update driver details",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (driver: any) => {
    if (driver.status === 'DELETED') return; // Don't show delete for already deleted drivers
    
    try {
      await updateStatus({ accountid: driver.accountid, status: 'DELETED' });
      toast({
        title: "Driver Deleted",
        description: `${driver.firstname} ${driver.lastname} has been marked as deleted`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete driver",
        variant: "destructive",
      });
    }
  };

  const handleStatusChange = (driver: Driver) => {
    if (driver.status === 'DELETED') {
      // Quick restore to ACTIVE
      handleStatusUpdate(driver.accountid, 'ACTIVE');
    } else {
      // Open status dialog
      setStatusDriver(driver);
      setIsStatusDialogOpen(true);
    }
  };

  const handleStatusUpdate = async (accountid: string, status: string) => {
    try {
      await updateStatus({ accountid, status: status as any });
      toast({
        title: "Status Updated",
        description: `Driver status has been updated to ${status}`,
      });
      getDrivers({ offset: 0, limit: 10 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update driver status",
        variant: "destructive",
      });
    }
  };

  const handleAddDriver = async (driverData: any) => {
    try {
      const result = await createNewDriver(driverData);
      if (result.type.endsWith('/rejected')) {
        const errorPayload = result.payload as any;
        let errorMessage = "Failed to create driver";
        
        // Handle specific error messages
        if (errorPayload?.messageId === 'USER_005') {
          errorMessage = "User already exists";
        } else if (errorPayload?.message) {
          errorMessage = errorPayload.message;
        } else if (errorPayload?.data?.errors) {
          errorMessage = errorPayload.data.errors.join(', ');
        }
        
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
        throw new Error(errorMessage);
      }
      
      // Success case
      toast({
        title: "Driver Created",
        description: "New driver has been created successfully",
      });
      setIsAddDialogOpen(false);
      getDrivers({ offset: 0, limit: 10 });
      getStats();
    } catch (error: any) {
      if (!error.message?.includes('Failed to create driver') && !error.message?.includes('User already exists')) {
        toast({
          title: "Error",
          description: error.message || "Failed to create driver",
          variant: "destructive",
        });
      }
      throw error;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Car className="w-8 h-8" />
              Driver Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage all registered drivers</p>
          </div>
          <Button className="metallic-gradient" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Driver
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Drivers</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalDrivers || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Active Drivers</p>
            <p className="text-2xl font-bold mt-1 text-green-400">
              {stats?.activeDrivers || 0}
            </p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Verified Drivers</p>
            <p className="text-2xl font-bold mt-1 text-blue-400">
              {stats?.verifiedDrivers || 0}
            </p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Offline Drivers</p>
            <p className="text-2xl font-bold mt-1 text-gray-400">
              {stats?.offlineDrivers || 0}
            </p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Online Drivers</p>
            <p className="text-2xl font-bold mt-1 text-green-500">
              {stats?.onlineDrivers || 0}
            </p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={drivers}
          searchPlaceholder="Search drivers by name, phone, or license..."
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          loading={loading}
        />

        <DriverEditDialog
          driver={editDriver}
          open={isEditDialogOpen}
          onClose={() => setIsEditDialogOpen(false)}
          onSave={handleSaveEdit}
        />

        <DriverStatusDialog
          driver={statusDriver}
          open={isStatusDialogOpen}
          onClose={() => setIsStatusDialogOpen(false)}
          onSave={handleStatusUpdate}
        />

        <DriverAddDialog
          open={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onSave={handleAddDriver}
        />
      </div>
    </DashboardLayout>
  );
};

export default Drivers;