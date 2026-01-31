import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { Driver } from "@/store/slices/driver/types";
import { useState, useEffect } from "react";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";

interface DriverEditDialogProps {
  driver: Driver | null;
  open: boolean;
  onClose: () => void;
  onSave: (accountid: string, data: any) => void;
}

export function DriverEditDialog({ driver, open, onClose, onSave }: DriverEditDialogProps) {
  const { formatDateValue } = useGlobalParameters();
  
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
    profilePicture: "",
    dateOfBirth: "",
    isVerified: false,
    activeStatus: "ONLINE" as "ONLINE" | "BUSY" | "OFFLINE" | "BREAK",
  });

  useEffect(() => {
    if (driver) {
      setFormData({
        firstName: driver.firstname,
        middleName: driver.middlename,
        lastName: driver.lastname,
        email: driver.email,
        phone: driver.phone,
        address: driver.address,
        pincode: driver.pincode,
        profilePicture: driver.profilepicture,
        dateOfBirth: driver.dateofbirth.split('T')[0],
        isVerified: driver.isverified,
        activeStatus: driver.activestatus,
      });
    }
  }, [driver]);

  const handleSave = () => {
    if (driver) {
      const updateData: any = {};
      if (formData.firstName !== driver.firstname) updateData.firstName = formData.firstName;
      if (formData.middleName !== driver.middlename) updateData.middleName = formData.middleName;
      if (formData.lastName !== driver.lastname) updateData.lastName = formData.lastName;
      if (formData.email !== driver.email) updateData.email = formData.email;
      if (formData.phone !== driver.phone) updateData.phone = formData.phone;
      if (formData.address !== driver.address) updateData.address = formData.address;
      if (formData.pincode !== driver.pincode) updateData.pincode = formData.pincode;
      if (formData.profilePicture !== driver.profilepicture) updateData.profilePicture = formData.profilePicture;
      if (formData.dateOfBirth !== driver.dateofbirth.split('T')[0]) updateData.dateOfBirth = formData.dateOfBirth;
      if (formData.isVerified !== driver.isverified) updateData.isVerified = formData.isVerified;
      if (formData.activeStatus !== driver.activestatus) updateData.activeStatus = formData.activeStatus;
      
      onSave(driver.accountid, updateData);
      onClose();
    }
  };

  if (!driver) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-card border-white/20 max-w-lg">
        <DialogHeader>
          <DialogTitle className="metallic-text">Edit Driver</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>First Name</Label>
              <Input
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="glass-card border-white/20"
              />
            </div>
            <div>
              <Label>Last Name</Label>
              <Input
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="glass-card border-white/20"
              />
            </div>
          </div>

          <div>
            <Label>Middle Name</Label>
            <Input
              value={formData.middleName}
              onChange={(e) => setFormData({...formData, middleName: e.target.value})}
              className="glass-card border-white/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="glass-card border-white/20"
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="glass-card border-white/20"
              />
            </div>
          </div>

          <div>
            <Label>Address</Label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="glass-card border-white/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Pincode</Label>
              <Input
                value={formData.pincode}
                onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                className="glass-card border-white/20"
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Active Status</Label>
              <Select value={formData.activeStatus} onValueChange={(value: any) => setFormData({...formData, activeStatus: value})}>
                <SelectTrigger className="glass-card border-white/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ONLINE">Online</SelectItem>
                  <SelectItem value="BUSY">Busy</SelectItem>
                  <SelectItem value="OFFLINE">Offline</SelectItem>
                  <SelectItem value="BREAK">Break</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-6">
              <Switch
                checked={formData.isVerified}
                onCheckedChange={(checked) => setFormData({...formData, isVerified: checked})}
              />
              <Label>Verified</Label>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSave} className="metallic-gradient">Save Changes</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}