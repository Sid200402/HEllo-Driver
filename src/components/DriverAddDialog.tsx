import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { CreateDriverParams } from "@/store/slices/driver/types";

interface DriverAddDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (driverData: CreateDriverParams) => Promise<void>;
}

export const DriverAddDialog = ({ open, onClose, onSave }: DriverAddDialogProps) => {
  const [formData, setFormData] = useState<CreateDriverParams>({
    loginId: "",
    email: "",
    password: "",
    firstName: "",
    middleName: "",
    lastName: "",
    phone: "",
    address: "",
    pincode: "",
    profilePicture: "",
    dateOfBirth: "",
    activeStatus: "OFFLINE",
    termsAccepted: false,
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof CreateDriverParams, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-fill loginId when email changes
    if (field === 'email') {
      setFormData(prev => ({
        ...prev,
        loginId: value
      }));
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await onSave(formData);
      // Success - dialog will be closed by parent component
    } catch (error) {
      // Clear form on error (like user already exists)
      setFormData({
        loginId: "",
        email: "",
        password: "",
        firstName: "",
        middleName: "",
        lastName: "",
        phone: "",
        address: "",
        pincode: "",
        profilePicture: "",
        dateOfBirth: "",
        activeStatus: "OFFLINE",
        termsAccepted: false,
      });
    } finally {
      setLoading(false);
    }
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
      address: "",
      pincode: "",
      profilePicture: "",
      dateOfBirth: "",
      activeStatus: "OFFLINE",
      termsAccepted: false,
    });
    onClose();
  };

  const handleFileUploaded = (url: string) => {
    setFormData(prev => ({
      ...prev,
      profilePicture: url
    }));
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Driver</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <Label htmlFor="loginId">Login ID *</Label>
              <Input
                id="loginId"
                value={formData.loginId}
                onChange={(e) => handleInputChange('loginId', e.target.value)}
                placeholder="Auto-filled from email"
                readOnly
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password">Password *</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Enter password (minimum 6 characters)"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                placeholder="Enter first name"
              />
            </div>
            <div>
              <Label htmlFor="middleName">Middle Name</Label>
              <Input
                id="middleName"
                value={formData.middleName}
                onChange={(e) => handleInputChange('middleName', e.target.value)}
                placeholder="Enter middle name"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                placeholder="Enter last name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter address"
              />
            </div>
            <div>
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                value={formData.pincode}
                onChange={(e) => handleInputChange('pincode', e.target.value)}
                placeholder="Enter pincode"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="activeStatus">Active Status</Label>
            <Select value={formData.activeStatus} onValueChange={(value) => handleInputChange('activeStatus', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select active status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ONLINE">Online</SelectItem>
                <SelectItem value="OFFLINE">Offline</SelectItem>
                <SelectItem value="BUSY">Busy</SelectItem>
                <SelectItem value="BREAK">Break</SelectItem>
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
                  throw error;
                }
              }}
              onFileUploaded={handleFileUploaded}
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

          <div className="flex items-center space-x-2">
            <Checkbox
              id="termsAccepted"
              checked={formData.termsAccepted}
              onCheckedChange={(checked) => handleInputChange('termsAccepted', checked)}
            />
            <Label htmlFor="termsAccepted">Terms Accepted</Label>
          </div>
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={loading || !formData.email || !formData.password || !formData.firstName || !formData.lastName || !formData.phone}
            className="metallic-gradient"
          >
            {loading ? "Creating..." : "Create Driver"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};