import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Settings, Edit, Eye, Upload, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState, useRef } from "react";
import { useServiceTypes } from "@/hooks/useServiceTypes";
import type { ServiceType } from "@/store/slices/service-types/types";
import { uploadFile } from "@/lib/api/upload";
import axiosInstance from "@/lib/api/axios";
import { ADMIN_ENDPOINTS } from "@/lib/api/constants";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { CustomTimePicker } from "@/components/CustomTimePicker";



const Services = () => {
  const { toast } = useToast();
  const { parameters, getGlobalParameters } = useGlobalParameters();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [cities, setCities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "HOURLY" as 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY',
    description: "",
    icon: "",
    baseFare: "",
    dayStartTime: "06:00:00",
    nightStartTime: "17:00:00",
    oneWayMultiplier: "1.0",
    twoWayMultiplier: "1.8",
    availability: "ALL_REGIONS" as "ALL_REGIONS" | "SPECIFIC_CITIES",
    cityIds: [] as string[],
    categoryId: "",
    vehicleTypeId: "",
  });
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchServiceTypes();
    fetchStats();
    fetchCities();
    getGlobalParameters();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await axiosInstance.get('/cities?status=ACTIVE&limit=100');
      console.log('Cities response:', response.data);
      setCities(response.data.result || []);
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchServiceTypes = async () => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES);
      setServiceTypes(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch service types:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES_STATS);
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const formatTimeForDisplay = (timeString: string) => {
    if (!timeString) return "N/A";
    
    const [hours, minutes] = timeString.split(':');
    const hour24 = parseInt(hours);
    
    if (parameters?.timeFormat === '12-hour') {
      const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
      const ampm = hour24 >= 12 ? 'PM' : 'AM';
      return `${hour12}:${minutes} ${ampm}`;
    }
    
    return `${hours}:${minutes}`;
  };

  const columns = [
    { key: "serviceTypeId", label: "Service ID" },
    { key: "name", label: "Service Name" },
    { key: "description", label: "Description" },
    { 
      key: "baseFare", 
      label: "Base Fare",
      render: (value: number) => parameters?.defaultCurrency === 'USD' ? `$${value}` : `₹${value}`
    },
    { 
      key: "dayStartTime", 
      label: "Day Start",
      render: (value: string) => formatTimeForDisplay(value)
    },
    { 
      key: "nightStartTime", 
      label: "Night Start",
      render: (value: string) => formatTimeForDisplay(value)
    },
    { 
      key: "oneWayMultiplier", 
      label: "One Way",
      render: (value: number) => value ? `${value}x` : "N/A"
    },
    { 
      key: "twoWayMultiplier", 
      label: "Two Way",
      render: (value: number) => value ? `${value}x` : "N/A"
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'INACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
    {
      key: "availability",
      label: "Availability",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ALL_REGIONS' ? 'bg-blue-500/20 text-blue-400' : 'bg-orange-500/20 text-orange-400'}
        `}>
          {value.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, service: ServiceType) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleView(service)}>
              View
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleEdit(service)}>
              Edit
            </DropdownMenuItem>
            {service.status === 'ACTIVE' && (
              <>
                <DropdownMenuItem onClick={() => handleStatusChange(service, 'INACTIVE')}>
                  Deactivate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(service, 'DELETED')} className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </>
            )}
            {service.status === 'INACTIVE' && (
              <>
                <DropdownMenuItem onClick={() => handleStatusChange(service, 'ACTIVE')}>
                  Activate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(service, 'DELETED')} className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </>
            )}
            {service.status === 'DELETED' && (
              <DropdownMenuItem onClick={() => handleStatusChange(service, 'ACTIVE')}>
                Restore
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const handleCreateService = async () => {
    try {
      setUploading(true);
      await axiosInstance.post(ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES, {
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
        baseFare: parseFloat(formData.baseFare),
        dayStartTime: formData.dayStartTime,
        nightStartTime: formData.nightStartTime,
        oneWayMultiplier: parseFloat(formData.oneWayMultiplier) || 1.0,
        twoWayMultiplier: parseFloat(formData.twoWayMultiplier) || 1.8,
        availability: formData.availability,
        categoryId: formData.categoryId || undefined,
        vehicleTypeId: formData.vehicleTypeId || undefined,
        cityIds: formData.availability === 'SPECIFIC_CITIES' ? formData.cityIds : undefined,
      });
      toast({
        title: "Service Created",
        description: `New service created: ${formData.name}`,
      });
      setIsCreateOpen(false);
      setFormData({ name: "HOURLY", description: "", icon: "", baseFare: "", dayStartTime: "06:00:00", nightStartTime: "17:00:00", oneWayMultiplier: "1.0", twoWayMultiplier: "1.8", availability: "ALL_REGIONS", cityIds: [], categoryId: "", vehicleTypeId: "" });
      fetchServiceTypes();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to create service",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleUpdateService = async () => {
    if (!selectedService) return;
    try {
      setUploading(true);
      await axiosInstance.patch(`${ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES}/${selectedService.id}`, {
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
        baseFare: parseFloat(formData.baseFare),
        dayStartTime: formData.dayStartTime,
        nightStartTime: formData.nightStartTime,
        oneWayMultiplier: parseFloat(formData.oneWayMultiplier) || 1.0,
        twoWayMultiplier: parseFloat(formData.twoWayMultiplier) || 1.8,
        availability: formData.availability,
        categoryId: formData.categoryId || undefined,
        vehicleTypeId: formData.vehicleTypeId || undefined,
        cityIds: formData.availability === 'SPECIFIC_CITIES' ? formData.cityIds : undefined,
      });
      toast({
        title: "Service Updated",
        description: `Service updated: ${formData.name}`,
      });
      setIsEditOpen(false);
      setSelectedService(null);
      setFormData({ name: "HOURLY", description: "", icon: "", baseFare: "", dayStartTime: "06:00:00", nightStartTime: "17:00:00", oneWayMultiplier: "1.0", twoWayMultiplier: "1.8", availability: "ALL_REGIONS", cityIds: [], categoryId: "", vehicleTypeId: "" });
      fetchServiceTypes();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to update service",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleView = (service: ServiceType) => {
    setSelectedService(service);
    setIsViewOpen(true);
  };

  const handleEdit = (service: ServiceType) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      description: service.description || "",
      icon: service.icon || "",
      baseFare: service.baseFare.toString(),
      dayStartTime: service.dayStartTime || "",
      nightStartTime: service.nightStartTime || "",
      oneWayMultiplier: service.oneWayMultiplier?.toString() || "",
      twoWayMultiplier: service.twoWayMultiplier?.toString() || "",
      availability: service.availability,
      cityIds: [],
      categoryId: service.category?.id || "",
      vehicleTypeId: service.vehicleType?.id || "",
    });
    setIsEditOpen(true);
  };

  const handleStatusChange = async (service: ServiceType, newStatus: 'ACTIVE' | 'INACTIVE' | 'DELETED') => {
    try {
      await axiosInstance.patch(`${ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES}/${service.id}/${newStatus}`);
      const actionText = newStatus === 'DELETED' ? 'deleted' : newStatus === 'ACTIVE' ? 'activated' : 'deactivated';
      toast({
        title: "Success",
        description: `Service "${service.name}" has been ${actionText}`,
      });
      fetchServiceTypes();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to update service status",
        variant: "destructive",
      });
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const result = await uploadFile(file);
      setFormData({ ...formData, icon: result.fileName });
      toast({
        title: "File Uploaded",
        description: "Icon uploaded successfully",
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload icon",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Settings className="w-8 h-8" />
              Services Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage service types and pricing</p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="metallic-gradient">
                <Plus className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create Service Type</DialogTitle>
                <DialogDescription>Add a new service type to your platform</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Service Name</Label>
                    <Select value={formData.name} onValueChange={(v: 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY') => setFormData({ ...formData, name: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="HOURLY">Hourly</SelectItem>
                        <SelectItem value="DAY">Day</SelectItem>
                        <SelectItem value="NIGHT">Night</SelectItem>
                        <SelectItem value="OUTSTATION">Outstation</SelectItem>
                        <SelectItem value="INTERCITY">Intercity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Icon</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Icon filename"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                        className="glass-card border-white/20 flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="border-primary/50"
                      >
                        <Upload className="w-4 h-4" />
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input
                    placeholder="Service description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Base Fare (₹)</Label>
                    <Input
                      type="number"
                      placeholder="50"
                      value={formData.baseFare}
                      onChange={(e) => setFormData({ ...formData, baseFare: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Day Start Time</Label>
                    <CustomTimePicker
                      value={formData.dayStartTime}
                      onChange={(value) => setFormData({ ...formData, dayStartTime: value })}
                      timeFormat={parameters?.timeFormat}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Night Start Time</Label>
                    <CustomTimePicker
                      value={formData.nightStartTime}
                      onChange={(value) => setFormData({ ...formData, nightStartTime: value })}
                      timeFormat={parameters?.timeFormat}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>One Way Multiplier</Label>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="1.0"
                      value={formData.oneWayMultiplier}
                      onChange={(e) => setFormData({ ...formData, oneWayMultiplier: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Two Way Multiplier</Label>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="1.8"
                      value={formData.twoWayMultiplier}
                      onChange={(e) => setFormData({ ...formData, twoWayMultiplier: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label>Availability</Label>
                    <Select value={formData.availability} onValueChange={(v: "ALL_REGIONS" | "SPECIFIC_CITIES") => setFormData({ ...formData, availability: v, cityIds: v === 'ALL_REGIONS' ? [] : formData.cityIds })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select availability" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="ALL_REGIONS">All Regions</SelectItem>
                        <SelectItem value="SPECIFIC_CITIES">Specific Cities</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.availability === 'SPECIFIC_CITIES' && (
                    <div className="space-y-2">
                      <Label>Select Cities (Available: {cities.length})</Label>
                      <Select value="" onValueChange={(cityId) => {
                        console.log('Selected city ID:', cityId);
                        if (!formData.cityIds.includes(cityId)) {
                          setFormData({ ...formData, cityIds: [...formData.cityIds, cityId] });
                        }
                      }}>
                        <SelectTrigger className="glass-card border-white/20">
                          <SelectValue placeholder="Add cities" />
                        </SelectTrigger>
                        <SelectContent className="glass-card border-white/20">
                          {cities.length === 0 ? (
                            <SelectItem value="no-cities" disabled>No cities available</SelectItem>
                          ) : (
                            cities.filter(city => !formData.cityIds.includes(city.id)).map((city) => (
                              <SelectItem key={city.id} value={city.id}>{city.name}</SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                      {formData.cityIds.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.cityIds.map((cityId) => {
                            const city = cities.find(c => c.id === cityId);
                            return (
                              <span key={cityId} className="px-2 py-1 bg-primary/20 text-primary rounded-md text-sm flex items-center gap-1">
                                {city?.name}
                                <button type="button" onClick={() => setFormData({ ...formData, cityIds: formData.cityIds.filter(id => id !== cityId) })} className="text-xs hover:text-red-400">×</button>
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <Button onClick={handleCreateService} className="w-full metallic-gradient" disabled={uploading}>
                  {uploading ? "Creating..." : "Create Service"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Services</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalServices || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Active Services</p>
            <p className="text-2xl font-bold mt-1 text-green-400">{stats?.activeServices || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Categories</p>
            <p className="text-2xl font-bold mt-1 text-blue-400">{stats?.categories || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Avg Base Fare</p>
            <p className="text-2xl font-bold mt-1 text-purple-400">₹{Math.round(stats?.avgBaseFare || 0)}</p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={serviceTypes}
          searchPlaceholder="Search services by name or description..."
          loading={loading}
        />

        {/* Edit Service Dialog */}
        <Dialog open={isEditOpen} onOpenChange={() => {
          setIsEditOpen(false);
          setSelectedService(null);
          setFormData({ name: "HOURLY", description: "", icon: "", baseFare: "", dayStartTime: "06:00:00", nightStartTime: "17:00:00", oneWayMultiplier: "1.0", twoWayMultiplier: "1.8", availability: "ALL_REGIONS", cityIds: [] });
        }}>
          <DialogContent className="glass-card border-white/20 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Edit Service Type</DialogTitle>
              <DialogDescription>Update service type details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Service Name</Label>
                  <Select value={formData.name} onValueChange={(v: 'HOURLY' | 'DAY' | 'NIGHT' | 'OUTSTATION' | 'INTERCITY') => setFormData({ ...formData, name: v })}>
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/20">
                      <SelectItem value="HOURLY">Hourly</SelectItem>
                      <SelectItem value="DAY">Day</SelectItem>
                      <SelectItem value="NIGHT">Night</SelectItem>
                      <SelectItem value="OUTSTATION">Outstation</SelectItem>
                      <SelectItem value="INTERCITY">Intercity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Icon</Label>
                  <Input
                    placeholder="e.g., car"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  placeholder="Service description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Base Fare (₹)</Label>
                  <Input
                    type="number"
                    placeholder="50"
                    value={formData.baseFare}
                    onChange={(e) => setFormData({ ...formData, baseFare: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Day Start Time</Label>
                  <CustomTimePicker
                    value={formData.dayStartTime}
                    onChange={(value) => setFormData({ ...formData, dayStartTime: value })}
                    timeFormat={parameters?.timeFormat}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Night Start Time</Label>
                  <CustomTimePicker
                    value={formData.nightStartTime}
                    onChange={(value) => setFormData({ ...formData, nightStartTime: value })}
                    timeFormat={parameters?.timeFormat}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>One Way Multiplier</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="1.0"
                    value={formData.oneWayMultiplier}
                    onChange={(e) => setFormData({ ...formData, oneWayMultiplier: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Two Way Multiplier</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="1.8"
                    value={formData.twoWayMultiplier}
                    onChange={(e) => setFormData({ ...formData, twoWayMultiplier: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Availability</Label>
                <Select value={formData.availability} onValueChange={(v: "ALL_REGIONS" | "SPECIFIC_CITIES") => setFormData({ ...formData, availability: v, cityIds: v === 'ALL_REGIONS' ? [] : formData.cityIds })}>
                  <SelectTrigger className="glass-card border-white/20">
                    <SelectValue placeholder="Select availability" />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-white/20">
                    <SelectItem value="ALL_REGIONS">All Regions</SelectItem>
                    <SelectItem value="SPECIFIC_CITIES">Specific Cities</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.availability === 'SPECIFIC_CITIES' && (
                <div className="space-y-2">
                  <Label>Select Cities (Available: {cities.length})</Label>
                  <Select value="" onValueChange={(cityId) => {
                    console.log('Selected city ID:', cityId);
                    if (!formData.cityIds.includes(cityId)) {
                      setFormData({ ...formData, cityIds: [...formData.cityIds, cityId] });
                    }
                  }}>
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Add cities" />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/20">
                      {cities.length === 0 ? (
                        <SelectItem value="no-cities" disabled>No cities available</SelectItem>
                      ) : (
                        cities.filter(city => !formData.cityIds.includes(city.id)).map((city) => (
                          <SelectItem key={city.id} value={city.id}>{city.name}</SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  {formData.cityIds.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.cityIds.map((cityId) => {
                        const city = cities.find(c => c.id === cityId);
                        return (
                          <span key={cityId} className="px-2 py-1 bg-primary/20 text-primary rounded-md text-sm flex items-center gap-1">
                            {city?.name}
                            <button type="button" onClick={() => setFormData({ ...formData, cityIds: formData.cityIds.filter(id => id !== cityId) })} className="text-xs hover:text-red-400">×</button>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <Button onClick={handleUpdateService} className="w-full metallic-gradient" disabled={uploading}>
                {uploading ? "Updating..." : "Update Service"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* View Service Dialog */}
        {selectedService && (
          <Dialog open={isViewOpen} onOpenChange={() => {
            setIsViewOpen(false);
            setSelectedService(null);
          }}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Service Details - {selectedService.name}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Service ID</Label>
                    <p className="font-medium">{selectedService.serviceTypeId}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium
                        ${selectedService.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}
                      `}>
                        {selectedService.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  <p className="font-medium">{selectedService.description}</p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Base Fare</Label>
                    <p className="font-medium">₹{selectedService.baseFare}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Day Start Time</Label>
                    <p className="font-medium">{selectedService.dayStartTime || "N/A"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Night Start Time</Label>
                    <p className="font-medium">{selectedService.nightStartTime || "N/A"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">One Way Multiplier</Label>
                    <p className="font-medium">{selectedService.oneWayMultiplier ? `${selectedService.oneWayMultiplier}x` : "N/A"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Two Way Multiplier</Label>
                    <p className="font-medium">{selectedService.twoWayMultiplier ? `${selectedService.twoWayMultiplier}x` : "N/A"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Availability</Label>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium
                        ${selectedService.availability === 'ALL_REGIONS' ? 'bg-blue-500/20 text-blue-400' : 'bg-orange-500/20 text-orange-400'}
                      `}>
                        {selectedService.availability.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Icon</Label>
                    <p className="font-medium">{selectedService.icon}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Created At</Label>
                    <p className="font-medium">{new Date(selectedService.createdAt).toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Updated At</Label>
                    <p className="font-medium">{new Date(selectedService.updatedAt).toLocaleString()}</p>
                  </div>
                </div>

                {selectedService.category && (
                  <div>
                    <Label className="text-muted-foreground">Category</Label>
                    <p className="font-medium">{selectedService.category.name}</p>
                  </div>
                )}

                {selectedService.vehicleType && (
                  <div>
                    <Label className="text-muted-foreground">Vehicle Type</Label>
                    <p className="font-medium">{selectedService.vehicleType.name} (Multiplier: {selectedService.vehicleType.priceMultiplier}x)</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Services;