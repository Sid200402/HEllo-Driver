import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ZoneStatus } from "@/store/slices/zones/types";

interface Zone {
  id: string;
  name: string;
  code: string;
  status: ZoneStatus;
}

interface ZoneStatusDialogProps {
  zone: Zone | null;
  open: boolean;
  onClose: () => void;
  onStatusUpdate: (id: string, status: ZoneStatus) => Promise<void>;
}

export function ZoneStatusDialog({ zone, open, onClose, onStatusUpdate }: ZoneStatusDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<ZoneStatus>(zone?.status || ZoneStatus.ACTIVE);
  const [loading, setLoading] = useState(false);

  const handleStatusUpdate = async () => {
    if (!zone || selectedStatus === zone.status) return;
    
    setLoading(true);
    try {
      await onStatusUpdate(zone.id, selectedStatus);
      onClose();
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!zone) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md glass-card">
        <DialogHeader>
          <DialogTitle>Change Zone Status</DialogTitle>
          <DialogDescription>
            Update the status for zone: {zone.name} ({zone.code})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Status */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Current Status</label>
            <Badge variant={zone.status === ZoneStatus.ACTIVE ? "default" : "outline"}>
              {zone.status}
            </Badge>
          </div>

          {/* Status Update */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Change Status To</label>
            <Select value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as ZoneStatus)}>
              <SelectTrigger className="glass-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ZoneStatus.ACTIVE}>ACTIVE</SelectItem>
                <SelectItem value={ZoneStatus.DEACTIVE}>DEACTIVE</SelectItem>
                <SelectItem value={ZoneStatus.PENDING}>PENDING</SelectItem>
                <SelectItem value={ZoneStatus.DELETED}>DELETED</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            {selectedStatus !== zone.status && (
              <Button 
                onClick={handleStatusUpdate} 
                disabled={loading}
                className="flex-1"
              >
                {loading ? "Updating..." : "Update Status"}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}