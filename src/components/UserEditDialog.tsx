import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { User } from "@/store/slices/user/types";
import { useState, useEffect } from "react";

interface UserEditDialogProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
  onSave: (id: string, data: any) => void;
}

import { useLocations } from "@/hooks/useLocations";

export function UserEditDialog({ user, open, onClose, onSave }: UserEditDialogProps) {
  const { cities, getCities, clearCities } = useLocations();
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "MALE" as "MALE" | "FEMALE" | "OTHER",
    profilePicture: "",
    bio: "",
    address: "",
    cityId: "",
  });

  useEffect(() => {
    loadInitialCities();
    if (user) {
      console.log('User data received:', user);
      setFormData({
        firstName: user.userDetail_firstName || user.firstname || "",
        middleName: user.userDetail_middleName || user.middlename || "",
        lastName: user.userDetail_lastName || user.lastname || "",
        email: user.account_email || user.email || "",
        phone: user.account_phoneNumber || user.phone || "",
        dateOfBirth: (user.userDetail_dateOfBirth || user.dateofbirth) ? (user.userDetail_dateOfBirth || user.dateofbirth).split('T')[0] : "",
        gender: user.userDetail_gender || user.gender || "MALE",
        profilePicture: user.userDetail_profilePicture || user.profilepicture || "",
        bio: user.userDetail_bio || user.bio || "",
        address: user.userDetail_address || user.address || "",
        cityId: user.userDetail_cityId || user.cityid || "",
      });
    }
  }, [user]);

  const loadInitialCities = async () => {
    setIsLoadingCities(true);
    clearCities();
    await getCities({ limit: 100, status: ['ACTIVE'], keyword: citySearch });
    setIsLoadingCities(false);
  };

  const handleSave = () => {
    if (user) {
      // Only include fields that have values
      const cleanData: any = {};
      
      if (formData.firstName.trim()) cleanData.firstName = formData.firstName;
      if (formData.middleName.trim()) cleanData.middleName = formData.middleName;
      if (formData.lastName.trim()) cleanData.lastName = formData.lastName;
      if (formData.email.trim()) cleanData.email = formData.email;
      if (formData.phone.trim()) cleanData.phone = formData.phone;
      if (formData.dateOfBirth) cleanData.dateOfBirth = formData.dateOfBirth;
      if (formData.profilePicture.trim()) cleanData.profilePicture = formData.profilePicture;
      if (formData.bio.trim()) cleanData.bio = formData.bio;
      if (formData.address.trim()) cleanData.address = formData.address;
      if (formData.cityId.trim()) cleanData.cityId = formData.cityId;
      
      cleanData.gender = formData.gender;
      
      onSave(user.id, cleanData);
      onClose();
    }
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-card border-white/20 max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="metallic-text">Edit User</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Gender</Label>
              <Select value={formData.gender} onValueChange={(value: any) => setFormData({...formData, gender: value})}>
                <SelectTrigger className="glass-card border-white/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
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

          <div>
            <Label>Bio</Label>
            <Textarea
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="glass-card border-white/20"
              rows={3}
            />
          </div>

          <div>
            <Label>Address</Label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="glass-card border-white/20"
            />
          </div>

          <div>
            <Label>City</Label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowCityDropdown(!showCityDropdown);
                  if (!showCityDropdown && cities.length === 0) {
                    loadInitialCities();
                  }
                }}
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-card border-white/20"
              >
                <span>{formData.cityId ? cities.find(c => c.id === formData.cityId)?.name || 'Select city' : 'Select city'}</span>
                <svg className="h-4 w-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showCityDropdown && (
                <div className="absolute z-50 w-full mt-1 bg-background border border-input rounded-md shadow-lg max-h-[200px] overflow-hidden">
                  <div className="p-2 border-b">
                    <Input
                      placeholder="Search cities..."
                      value={citySearch}
                      onChange={(e) => {
                        setCitySearch(e.target.value);
                        clearCities();
                        loadInitialCities();
                      }}
                      className="h-8"
                    />
                  </div>
                  
                  <div className="max-h-[150px] overflow-y-auto">
                    {isLoadingCities ? (
                      <div className="p-2 text-center text-sm text-muted-foreground">
                        Loading cities...
                      </div>
                    ) : cities.length === 0 ? (
                      <div className="p-2 text-center text-sm text-muted-foreground">
                        No cities found
                      </div>
                    ) : (
                      cities.map((city) => (
                        <div
                          key={city.id}
                          className="px-3 py-2 hover:bg-accent cursor-pointer text-sm"
                          onClick={() => {
                            setFormData({...formData, cityId: city.id});
                            setShowCityDropdown(false);
                          }}
                        >
                          {city.name}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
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