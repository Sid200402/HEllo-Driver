import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { User } from "@/store/slices/user/types";

interface UserViewDialogProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

export function UserViewDialog({ user, open, onClose }: UserViewDialogProps) {
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-card border-white/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="metallic-text">User Details</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">User ID</label>
              <p className="font-medium">{user.userid}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Login ID</label>
              <p className="font-medium">{user.loginid}</p>
            </div>
          </div>

          {/* Personal Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">First Name</label>
              <p className="font-medium">{user.firstname}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Last Name</label>
              <p className="font-medium">{user.lastname}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Phone</label>
              <p className="font-medium">{user.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Gender</label>
              <p className="font-medium">{user.gender}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Date of Birth</label>
              <p className="font-medium">{new Date(user.dateofbirth).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Status Info */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Status</label>
              <div className="mt-1">
                <Badge variant={user.status === 'ACTIVE' ? 'default' : 'destructive'}>
                  {user.status}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Role</label>
              <div className="mt-1">
                <Badge variant="outline">{user.roles}</Badge>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Verified</label>
              <div className="mt-1">
                <Badge variant={user.isverified ? 'default' : 'destructive'}>
                  {user.isverified ? 'Verified' : 'Not Verified'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Bio */}
          {user.bio && (
            <div>
              <label className="text-sm text-muted-foreground">Bio</label>
              <p className="font-medium mt-1">{user.bio}</p>
            </div>
          )}

          {/* Timestamps */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <label className="text-sm text-muted-foreground">Created At</label>
              <p className="text-sm">{new Date(user.createdat).toLocaleString()}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Updated At</label>
              <p className="text-sm">{new Date(user.updatedat).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}