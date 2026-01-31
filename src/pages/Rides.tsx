import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRides } from "@/hooks/useRides";
import { useEffect, useState } from "react";
import { Ride } from "@/store/slices/rides/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

const Rides = () => {
  const { toast } = useToast();
  const { rides, stats, loading, error, pagination, getRides, getStats, updateStatus } = useRides();
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  useEffect(() => {
    getRides({ offset: 0, limit: 10 });
    getStats();
    // Make handleRideStatusChange available globally for DataTable
    (window as any).handleStatusChange = handleRideStatusChange;
    
    return () => {
      delete (window as any).handleStatusChange;
    };
  }, []);

  const columns = [
    { key: "ride_rideId", label: "Ride ID" },
    { key: "user_userId", label: "User ID" },
    { 
      key: "driver_firstName", 
      label: "Driver",
      render: (value: string | null, row: any) => 
        value ? `${value} ${row.driver_lastName || ''}` : 'Not Assigned'
    },
    { key: "ride_pickupLocation", label: "Pickup" },
    { key: "ride_dropoffLocation", label: "Dropoff" },
    { 
      key: "ride_actualFare", 
      label: "Fare",
      render: (value: string | null, row: any) => 
        `₹${value || row.ride_estimatedFare}`
    },
    {
      key: "ride_status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : ''}
          ${value === 'IN_PROGRESS' ? 'bg-blue-500/20 text-blue-400' : ''}
          ${value === 'REQUESTED' ? 'bg-yellow-500/20 text-yellow-400' : ''}
          ${value === 'CANCELLED' ? 'bg-red-500/20 text-red-400' : ''}
          ${value === 'ACCEPTED' ? 'bg-purple-500/20 text-purple-400' : ''}
        `}>
          {value}
        </span>
      ),
    },
    { 
      key: "ride_createdAt", 
      label: "Date & Time",
      render: (value: string) => new Date(value).toLocaleString()
    },
  ];

  const handleView = (ride: Ride) => {
    setSelectedRide(ride);
    setIsViewDialogOpen(true);
  };

  const handleRideStatusChange = async (ride: Ride) => {
    const newStatus = ride.ride_status === 'REQUESTED' ? 'ACCEPTED' : 
                     ride.ride_status === 'ACCEPTED' ? 'IN_PROGRESS' : 
                     ride.ride_status === 'IN_PROGRESS' ? 'COMPLETED' : 'REQUESTED';
    
    try {
      await updateStatus({
        id: ride.ride_id,
        status: newStatus as any
      });
      toast({
        title: "Status Updated",
        description: `Ride status changed to ${newStatus}`,
      });
      getRides({ offset: 0, limit: 10 });
      getStats();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update ride status",
        variant: "destructive",
      });
    }
  };

  const handleExport = () => {
    toast({
      title: "Export Data",
      description: "Ride data is being exported to CSV",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <TrendingUp className="w-8 h-8" />
              Rides Management
            </h1>
            <p className="text-muted-foreground mt-2">Track and manage all rides</p>
          </div>
          <Button onClick={handleExport} variant="outline" className="border-primary/50">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Rides</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalRides || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-bold mt-1 text-green-400">{stats?.completed || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Ongoing</p>
            <p className="text-2xl font-bold mt-1 text-blue-400">{stats?.ongoing || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold mt-1 text-yellow-400">{stats?.pending || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Cancelled</p>
            <p className="text-2xl font-bold mt-1 text-red-400">{stats?.cancelled || 0}</p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={rides}
          searchPlaceholder="Search rides by ID, user, or driver..."
          onView={handleView}
          loading={loading}
        />
      </div>

      {/* Ride View Dialog */}
      {selectedRide && (
        <Dialog open={isViewDialogOpen} onOpenChange={() => {
          setIsViewDialogOpen(false);
          setSelectedRide(null);
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ride Details - {selectedRide.ride_id}</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Ride ID</Label>
                  <p className="font-medium">{selectedRide.ride_rideId}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <div className="mt-1">
                    <Badge variant={selectedRide.ride_status === 'COMPLETED' ? 'default' : 'secondary'}>
                      {selectedRide.ride_status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">User ID</Label>
                  <p className="font-medium">{selectedRide.user_userId}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Driver</Label>
                  <p className="font-medium">
                    {selectedRide.driver_firstName ? 
                      `${selectedRide.driver_firstName} ${selectedRide.driver_lastName || ''}` : 
                      'Not Assigned'
                    }
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label className="text-muted-foreground">Pickup Location</Label>
                  <p className="font-medium">{selectedRide.ride_pickupLocation}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Dropoff Location</Label>
                  <p className="font-medium">{selectedRide.ride_dropoffLocation}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-muted-foreground">Distance</Label>
                  <p className="font-medium">{selectedRide.ride_distance} km</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Estimated Fare</Label>
                  <p className="font-medium">₹{selectedRide.ride_estimatedFare}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Actual Fare</Label>
                  <p className="font-medium">₹{selectedRide.ride_actualFare || 'N/A'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Created At</Label>
                  <p className="font-medium">{new Date(selectedRide.ride_createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Completed At</Label>
                  <p className="font-medium">
                    {selectedRide.ride_completedAt ? 
                      new Date(selectedRide.ride_completedAt).toLocaleString() : 
                      'Not Completed'
                    }
                  </p>
                </div>
              </div>

              {selectedRide.driver_phone && (
                <div>
                  <Label className="text-muted-foreground">Driver Phone</Label>
                  <p className="font-medium">{selectedRide.driver_phone}</p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
};

export default Rides;
