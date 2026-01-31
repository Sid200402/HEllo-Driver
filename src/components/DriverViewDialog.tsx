import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Driver } from "@/store/slices/driver/types";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";

interface DriverViewDialogProps {
  driver: Driver | null;
  open: boolean;
  onClose: () => void;
}

export function DriverViewDialog({ driver, open, onClose }: DriverViewDialogProps) {
  const { formatCurrencyValue, formatDateValue } = useGlobalParameters();
  
  if (!driver) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-card border-white/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="metallic-text">Driver Details</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Driver ID</label>
              <p className="font-medium">{driver.driverid}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Full Name</label>
              <p className="font-medium">{`${driver.firstname} ${driver.middlename ? driver.middlename + ' ' : ''}${driver.lastname}`}</p>
            </div>
          </div>

          {/* Personal Details */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">First Name</label>
              <p className="font-medium">{driver.firstname}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Middle Name</label>
              <p className="font-medium">{driver.middlename || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Last Name</label>
              <p className="font-medium">{driver.lastname}</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <p className="font-medium">{driver.email}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Phone</label>
              <p className="font-medium">{driver.phone}</p>
            </div>
          </div>

          {/* Address Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Address</label>
              <p className="font-medium">{driver.address}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Pincode</label>
              <p className="font-medium">{driver.pincode}</p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Date of Birth</label>
              <p className="font-medium">{formatDateValue(driver.dateofbirth)}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">License</label>
              <p className="font-medium">{driver.license}</p>
            </div>
          </div>

          {/* Vehicle Info */}
          <div>
            <label className="text-sm text-muted-foreground">Vehicle</label>
            <p className="font-medium">{driver.vehicle}</p>
          </div>

          {/* Performance Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Total Rides</label>
              <p className="font-medium">{driver.totalrides}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Earnings</label>
              <p className="font-medium">{formatCurrencyValue(parseFloat(driver.earnings || '0'))}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Rating</label>
              <p className="font-medium">{parseFloat(driver.rating || '0').toFixed(1)} ⭐</p>
            </div>
          </div>

          {/* Status Info */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Active Status</label>
              <div className="mt-1">
                <Badge variant={driver.activestatus === 'ONLINE' ? 'default' : 'secondary'}>
                  {driver.activestatus}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Account Status</label>
              <div className="mt-1">
                <Badge variant={driver.status === 'ACTIVE' ? 'default' : 'destructive'}>
                  {driver.status}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Verified</label>
              <div className="mt-1">
                <Badge variant={driver.isverified ? 'default' : 'destructive'}>
                  {driver.isverified ? 'Verified' : 'Not Verified'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Terms & Profile */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Terms Accepted</label>
              <div className="mt-1">
                <Badge variant={driver.termsaccepted ? 'default' : 'destructive'}>
                  {driver.termsaccepted ? 'Accepted' : 'Not Accepted'}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Profile Picture</label>
              <p className="text-sm">{driver.profilepicture ? 'Available' : 'Not Set'}</p>
            </div>
          </div>

          {/* Timestamps */}
          <div className="pt-4 border-t border-white/10">
            <div>
              <label className="text-sm text-muted-foreground">Created At</label>
              <p className="text-sm">{formatDateValue(driver.createdat)}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}