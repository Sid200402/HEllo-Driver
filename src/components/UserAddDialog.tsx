import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { useState } from "react";
import { CreateUserParams } from "@/store/slices/user/types";

interface UserAddDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (userData: CreateUserParams) => void;
  loading?: boolean;
}

export function UserAddDialog({ open, onClose, onSave, loading }: UserAddDialogProps) {
  const [formData, setFormData] = useState<CreateUserParams>({
    loginId: "",
    email: "",
    password: "",
    firstName: "",
    middleName: "",
    lastName: "",
    phone: "",
    dateOfBirth: "",
    gender: undefined,
    profilePicture: "",
    bio: "",
    address: "",
    cityId: "",
  });

  const handleSave = () => {
    const cleanData = { ...formData };
    // Remove empty optional fields
    if (!cleanData.middleName) delete cleanData.middleName;
    if (!cleanData.dateOfBirth) delete cleanData.dateOfBirth;
    if (!cleanData.gender) delete cleanData.gender;
    if (!cleanData.profilePicture) delete cleanData.profilePicture;
    if (!cleanData.bio) delete cleanData.bio;
    if (!cleanData.address) delete cleanData.address;
    if (!cleanData.cityId) delete cleanData.cityId;
    
    onSave(cleanData);
    // Reset form after successful save
    setFormData({
      loginId: "",
      email: "",
      password: "",
      firstName: "",
      middleName: "",
      lastName: "",
      phone: "",
      dateOfBirth: "",
      gender: undefined,
      profilePicture: "",
      bio: "",
      address: "",
      cityId: "",
    });
  };

  const handleClose = () => {
    setFormData({
      loginId: "",
      email: "",
      password: "",
      firstName: "",
      middleName: "",
      lastName: "",
      phone: "",
      dateOfBirth: "",
      gender: undefined,
      profilePicture: "",
      bio: "",
      address: "",
      cityId: "",
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="glass-card border-white/20 max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="metallic-text">Add New User</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  const email = e.target.value;
                  setFormData({...formData, email, loginId: email});
                }}
                className="glass-card border-white/20"
                placeholder="Enter email address"
              />
            </div>
            <div>
              <Label>Login ID (Auto-filled)</Label>
              <Input
                value={formData.loginId}
                className="glass-card border-white/20 bg-muted/50"
                placeholder="Auto-filled from email"
                disabled
              />
            </div>
          </div>

          <div>
            <Label>Password *</Label>
            <Input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="glass-card border-white/20"
              placeholder="Enter password (minimum 6 characters)"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>First Name *</Label>
              <Input
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="glass-card border-white/20"
                placeholder="First name"
              />
            </div>
            <div>
              <Label>Middle Name</Label>
              <Input
                value={formData.middleName}
                onChange={(e) => setFormData({...formData, middleName: e.target.value})}
                className="glass-card border-white/20"
                placeholder="Middle name"
              />
            </div>
            <div>
              <Label>Last Name *</Label>
              <Input
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="glass-card border-white/20"
                placeholder="Last name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone *</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="glass-card border-white/20"
                placeholder="Phone number"
              />
            </div>
            <div>
              <Label>Date of Birth</Label>
              <Input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                className="glass-card border-white/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Gender</Label>
              <Select value={formData.gender} onValueChange={(value: any) => setFormData({...formData, gender: value})}>
                <SelectTrigger className="glass-card border-white/20">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Profile Picture</Label>
              <FileUpload
                onUpload={async (file) => {
                  try {
                    const result = await uploadFile(file);
                    return {
                      success: true,
                      data: {
                        url: result.url,
                        fileName: result.fileName
                      }
                    };
                  } catch (error) {
                    throw error; // Let FileUpload component handle the error
                  }
                }}
                onFileUploaded={(url) => setFormData({...formData, profilePicture: url})}
                accept="image/*"
                maxSize={5 * 1024 * 1024}
              />
              {formData.profilePicture && (
                <div className="mt-2">
                  <img 
                    src={formData.profilePicture} 
                    alt="Profile preview" 
                    className="w-16 h-16 rounded-full object-cover border border-white/20"
                  />
                </div>
              )}
            </div>
          </div>

          <div>
            <Label>Bio</Label>
            <Textarea
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="glass-card border-white/20"
              placeholder="User bio/description"
              rows={3}
            />
          </div>

          <div>
            <Label>Address</Label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="glass-card border-white/20"
              placeholder="Address"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            className="metallic-gradient"
            disabled={loading || !formData.email || !formData.password || !formData.firstName || !formData.lastName || !formData.phone}
          >
            {loading ? "Creating..." : "Create User"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}