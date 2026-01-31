import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Driver } from "@/store/slices/driver/types";
import { useState } from "react";

interface DriverStatusDialogProps {
  driver: Driver | null;
  open: boolean;
  onClose: () => void;
  onSave: (accountid: string, status: string) => void;
}

export function DriverStatusDialog({ driver, open, onClose, onSave }: DriverStatusDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  const handleSave = () => {
    if (driver && selectedStatus) {
      onSave(driver.accountid, selectedStatus);
      onClose();
    }
  };

  if (!driver) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-card border-white/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="metallic-text">Change Account Status</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Driver: {driver.firstname} {driver.lastname}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Current Status: <span className="font-medium">{driver.status}</span>
            </p>
          </div>

          <div>
            <label className="text-sm font-medium">New Status</label>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="glass-card border-white/20 mt-2">
                <SelectValue placeholder="Select new status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="DEACTIVE">Deactive</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                <SelectItem value="BLOCKED">Blocked</SelectItem>
                <SelectItem value="DELETED">Deleted</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button 
              onClick={handleSave} 
              className="metallic-gradient"
              disabled={!selectedStatus || selectedStatus === driver.status}
            >
              Update Status
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}