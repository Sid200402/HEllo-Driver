import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface Zone {
  id: string;
  name: string;
  code: string;
}

interface ZoneDeleteDialogProps {
  zone: Zone | null;
  open: boolean;
  onClose: () => void;
  onDelete: (id: string, hard: boolean) => Promise<void>;
}

export function ZoneDeleteDialog({ zone, open, onClose, onDelete }: ZoneDeleteDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async (hard: boolean) => {
    if (!zone) return;
    
    setLoading(true);
    try {
      await onDelete(zone.id, hard);
      onClose();
    } catch (error) {
      console.error('Failed to delete zone:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!zone) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md glass-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <Trash2 className="w-5 h-5" />
            Delete Zone
          </DialogTitle>
          <DialogDescription>
            Delete zone: {zone.name} ({zone.code})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <Button
            variant="outline"
            onClick={() => handleDelete(false)}
            disabled={loading}
            className="w-full text-orange-600 hover:text-orange-600"
          >
            {loading ? "Deleting..." : "Soft Delete"}
          </Button>
          
          <Button
            variant="destructive"
            onClick={() => handleDelete(true)}
            disabled={loading}
            className="w-full"
          >
            {loading ? "Deleting..." : "Hard Delete"}
          </Button>

          <Button variant="outline" onClick={onClose} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}