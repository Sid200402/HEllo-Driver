import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Database, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { useMasterData } from "@/hooks/useMasterData";
import type { Category, VehicleType, CarCompany } from "@/store/slices/master-data/types";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";

const MasterData = () => {
  const { toast } = useToast();
  const { 
    categories, 
    vehicleTypes, 
    carCompanies, 
    loading, 
    getCategories,
    getVehicleTypes,
    getCarCompanies,
    createNewCategory,
    createNewVehicleType,
    createNewCarCompany,
    updateExistingCategory,
    updateExistingVehicleType,
    updateExistingCarCompany,
    updateCategoryStatusAction,
    updateVehicleTypeStatusAction,
    updateCarCompanyStatusAction
  } = useMasterData();

  const [activeTab, setActiveTab] = useState("categories");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Category | VehicleType | CarCompany | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    desc: "",
    icon: "",
    logo: "",
    minSeats: "",
    maxSeats: "",
  });

  useEffect(() => {
    setCurrentPage(1);
    fetchData();
  }, [activeTab, searchTerm, statusFilter]);

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = () => {
    const params = {
      offset: (currentPage - 1) * 10,
      limit: 10,
      ...(searchTerm && { search: searchTerm }),
      ...(statusFilter !== "all" && { status: statusFilter as "ACTIVE" | "DEACTIVE" | "DELETED" | "PENDING" })
    };

    if (activeTab === "categories") {
      getCategories(params);
    } else if (activeTab === "vehicleTypes") {
      getVehicleTypes(params);
    } else if (activeTab === "carCompanies") {
      getCarCompanies(params);
    }
  };

  const handleIconUpload = async (file: File) => {
    try {
      const result = await uploadFile(file);
      setFormData({ ...formData, icon: result.url, logo: result.url });
      toast({
        title: "Logo Uploaded",
        description: "Company logo uploaded successfully",
      });
      return {
        success: true,
        data: {
          url: result.url,
          fileName: result.fileName
        }
      };
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload logo",
        variant: "destructive",
      });
      throw new Error("Upload failed");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getPaginationInfo = () => {
    const dataMap = {
      categories: categories,
      vehicleTypes: vehicleTypes,
      carCompanies: carCompanies
    };
    const data = dataMap[activeTab as keyof typeof dataMap] || [];
    const total = 100; // Mock total for now
    const totalPages = Math.ceil(total / 10);
    
    return {
      total,
      current: currentPage,
      totalPages,
      showing: data.length
    };
  };

  const categoryColumns = [
    { key: "name", label: "Category Name" },
    { key: "desc", label: "Description" },
    { 
      key: "icon", 
      label: "Icon",
      render: (value: string) => (
        value ? (
          <img 
            src={value} 
            alt="Category Icon" 
            className="w-10 h-10 object-cover rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder.svg';
            }}
          />
        ) : (
          <span className="text-gray-400">No icon</span>
        )
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const vehicleTypeColumns = [
    { key: "name", label: "Vehicle Type" },
    { 
      key: "icon", 
      label: "Icon",
      render: (value: string) => (
        value ? (
          <img 
            src={value} 
            alt="Vehicle Icon" 
            className="w-10 h-10 object-cover rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder.svg';
            }}
          />
        ) : (
          <span className="text-gray-400">No icon</span>
        )
      ),
    },
    { key: "description", label: "Description" },
    { key: "minSeats", label: "Min Seats" },
    { key: "maxSeats", label: "Max Seats" },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const carCompanyColumns = [
    { key: "name", label: "Company Name" },
    { key: "description", label: "Description" },
    { 
      key: "logo", 
      label: "Logo",
      render: (value: string) => (
        value ? (
          <img 
            src={value} 
            alt="Company Logo" 
            className="w-10 h-10 object-cover rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder.svg';
            }}
          />
        ) : (
          <span className="text-gray-400">No logo</span>
        )
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const handleCreate = async () => {
    try {
      if (activeTab === "categories") {
        await createNewCategory({
          name: formData.name,
          desc: formData.desc,
          icon: formData.icon,
        });
      } else if (activeTab === "vehicleTypes") {
        await createNewVehicleType({
          name: formData.name,
          icon: formData.icon,
          minSeats: parseInt(formData.minSeats),
          maxSeats: parseInt(formData.maxSeats),
          description: formData.description,
        });
      } else if (activeTab === "carCompanies") {
        await createNewCarCompany({
          name: formData.name,
          description: formData.description,
          logo: formData.logo,
        });
      }

      toast({
        title: "Created Successfully",
        description: `${activeTab.slice(0, -1)} created successfully`,
      });
      setIsCreateOpen(false);
      setFormData({ name: "", description: "", desc: "", icon: "", logo: "", minSeats: "", maxSeats: "" });
      refreshData();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || `Failed to create ${activeTab.slice(0, -1)}`;
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleUpdate = async () => {
    if (!selectedItem) return;
    
    try {
      if (activeTab === "categories") {
        await updateExistingCategory({
          id: selectedItem.id,
          name: formData.name,
          desc: formData.desc,
          icon: formData.icon,
        });
      } else if (activeTab === "vehicleTypes") {
        await updateExistingVehicleType({
          id: selectedItem.id,
          name: formData.name,
          icon: formData.icon,
          minSeats: parseInt(formData.minSeats),
          maxSeats: parseInt(formData.maxSeats),
          description: formData.description,
        });
      } else if (activeTab === "carCompanies") {
        await updateExistingCarCompany({
          id: selectedItem.id,
          name: formData.name,
          description: formData.description,
          logo: formData.logo,
        });
      }

      toast({
        title: "Updated Successfully",
        description: `${activeTab.slice(0, -1)} updated successfully`,
      });
      setIsEditOpen(false);
      setSelectedItem(null);
      setFormData({ name: "", description: "", desc: "", icon: "", logo: "", minSeats: "", maxSeats: "" });
      refreshData();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || `Failed to update ${activeTab.slice(0, -1)}`;
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (item: Category | VehicleType | CarCompany) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      description: (item as VehicleType | CarCompany).description || "",
      desc: (item as Category).desc || "",
      icon: (item as Category | VehicleType).icon || "",
      logo: (item as CarCompany).logo || "",
      minSeats: (item as VehicleType).minSeats?.toString() || "",
      maxSeats: (item as VehicleType).maxSeats?.toString() || "",
    });
    setIsEditOpen(true);
  };

  const handleStatusToggle = async (item: Category | VehicleType | CarCompany) => {
    try {
      let newStatus: 'ACTIVE' | 'DEACTIVE';
      
      // For PENDING items, approve them (make ACTIVE)
      // For ACTIVE items, deactivate them
      // For DEACTIVE items, activate them
      if (item.status === 'PENDING' || item.status === 'DEACTIVE') {
        newStatus = 'ACTIVE';
      } else {
        newStatus = 'DEACTIVE';
      }
      
      if (activeTab === "categories") {
        await updateCategoryStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "vehicleTypes") {
        await updateVehicleTypeStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "carCompanies") {
        await updateCarCompanyStatusAction({ id: item.id, status: newStatus });
      }

      const actionText = item.status === 'PENDING' ? 'Approved' : 
                        newStatus === 'ACTIVE' ? 'Activated' : 'Deactivated';
      
      toast({
        title: "Status Updated",
        description: `Item ${actionText} successfully`,
      });
      refreshData();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || "Failed to update status";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (item: Category | VehicleType | CarCompany) => {
    try {
      const newStatus = item.status === 'DELETED' ? 'ACTIVE' : 'DELETED';
      
      if (activeTab === "categories") {
        await updateCategoryStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "vehicleTypes") {
        await updateVehicleTypeStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "carCompanies") {
        await updateCarCompanyStatusAction({ id: item.id, status: newStatus });
      }

      toast({
        title: newStatus === 'DELETED' ? "Deleted" : "Restored",
        description: `Item ${newStatus === 'DELETED' ? 'deleted' : 'restored'} successfully`,
      });
      refreshData();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || `Failed to ${item.status === 'DELETED' ? 'restore' : 'delete'} item`;
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const refreshData = () => {
    fetchData();
  };

  const getTabLabel = () => {
    switch (activeTab) {
      case "categories": return "Category";
      case "vehicleTypes": return "Vehicle Type";
      case "carCompanies": return "Car Company";
      default: return "Item";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Database className="w-8 h-8" />
              Master Data
            </h1>
            <p className="text-muted-foreground mt-2">Manage categories, vehicle types, and car companies</p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="metallic-gradient">
                <Plus className="w-4 h-4 mr-2" />
                Add {getTabLabel()}
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create {getTabLabel()}</DialogTitle>
                <DialogDescription>Add a new {getTabLabel().toLowerCase()} to the system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    placeholder={`${getTabLabel()} name`}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                {activeTab === "categories" && (
                  <>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        placeholder="Category description"
                        value={formData.desc}
                        onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Icon</Label>
                      {formData.icon && (
                        <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                          <img
                            src={formData.icon}
                            alt="Category Icon"
                            className="w-full h-full object-contain rounded"
                          />
                        </div>
                      )}
                      <FileUpload
                        onUpload={handleIconUpload}
                        accept="image/png,image/jpeg,image/svg+xml"
                        currentImage={formData.icon}
                        placeholder="Upload category icon"
                        recommendedSize="64x64px PNG/SVG"
                      />
                    </div>
                  </>
                )}
                {activeTab === "vehicleTypes" && (
                  <>
                    <div className="space-y-2">
                      <Label>Icon</Label>
                      {formData.icon && (
                        <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                          <img
                            src={formData.icon}
                            alt="Vehicle Icon"
                            className="w-full h-full object-contain rounded"
                          />
                        </div>
                      )}
                      <FileUpload
                        onUpload={handleIconUpload}
                        accept="image/png,image/jpeg,image/svg+xml"
                        currentImage={formData.icon}
                        placeholder="Upload vehicle icon"
                        recommendedSize="64x64px PNG/SVG"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        placeholder="Vehicle type description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Min Seats</Label>
                        <Input
                          type="number"
                          placeholder="1"
                          value={formData.minSeats}
                          onChange={(e) => setFormData({ ...formData, minSeats: e.target.value })}
                          className="glass-card border-white/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Max Seats</Label>
                        <Input
                          type="number"
                          placeholder="8"
                          value={formData.maxSeats}
                          onChange={(e) => setFormData({ ...formData, maxSeats: e.target.value })}
                          className="glass-card border-white/20"
                        />
                      </div>
                    </div>
                  </>
                )}
                {activeTab === "carCompanies" && (
                  <>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        placeholder="Car company description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Logo</Label>
                      {formData.logo && (
                        <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                          <img
                            src={formData.logo}
                            alt="Company Logo"
                            className="w-full h-full object-contain rounded"
                          />
                        </div>
                      )}
                      <FileUpload
                        onUpload={handleIconUpload}
                        accept="image/png,image/jpeg,image/svg+xml"
                        currentImage={formData.logo}
                        placeholder="Upload company logo"
                        recommendedSize="64x64px PNG/SVG"
                      />
                    </div>
                  </>
                )}
                <Button onClick={handleCreate} className="w-full metallic-gradient" disabled={loading}>
                  {loading ? "Creating..." : `Create ${getTabLabel()}`}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="vehicleTypes">Vehicle Types</TabsTrigger>
            <TabsTrigger value="carCompanies">Car Companies</TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="space-y-4">
            <DataTable
              columns={categoryColumns}
              data={categories}
              searchPlaceholder="Search categories..."
              onEdit={handleEdit}
              onStatusToggle={handleStatusToggle}
              onDelete={handleDelete}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="DEACTIVE">Inactive</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="DELETED">Deleted</SelectItem>
                  </SelectContent>
                </Select>
              }
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {((getPaginationInfo().current - 1) * 10) + 1} to {Math.min(getPaginationInfo().current * 10, getPaginationInfo().total)} of {getPaginationInfo().total} categories
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current - 1)}
                  disabled={getPaginationInfo().current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current + 1)}
                  disabled={getPaginationInfo().current === getPaginationInfo().totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="vehicleTypes" className="space-y-4">
            <DataTable
              columns={vehicleTypeColumns}
              data={vehicleTypes}
              searchPlaceholder="Search vehicle types..."
              onEdit={handleEdit}
              onStatusToggle={handleStatusToggle}
              onDelete={handleDelete}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="DEACTIVE">Inactive</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="DELETED">Deleted</SelectItem>
                  </SelectContent>
                </Select>
              }
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {((getPaginationInfo().current - 1) * 10) + 1} to {Math.min(getPaginationInfo().current * 10, getPaginationInfo().total)} of {getPaginationInfo().total} vehicle types
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current - 1)}
                  disabled={getPaginationInfo().current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current + 1)}
                  disabled={getPaginationInfo().current === getPaginationInfo().totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="carCompanies" className="space-y-4">
            <DataTable
              columns={carCompanyColumns}
              data={carCompanies}
              searchPlaceholder="Search car companies..."
              onEdit={handleEdit}
              onStatusToggle={handleStatusToggle}
              onDelete={handleDelete}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="DEACTIVE">Inactive</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="DELETED">Deleted</SelectItem>
                  </SelectContent>
                </Select>
              }
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {((getPaginationInfo().current - 1) * 10) + 1} to {Math.min(getPaginationInfo().current * 10, getPaginationInfo().total)} of {getPaginationInfo().total} car companies
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current - 1)}
                  disabled={getPaginationInfo().current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(getPaginationInfo().current + 1)}
                  disabled={getPaginationInfo().current === getPaginationInfo().totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Edit Dialog */}
        <Dialog open={isEditOpen} onOpenChange={() => {
          setIsEditOpen(false);
          setSelectedItem(null);
          setFormData({ name: "", description: "", desc: "", icon: "", logo: "", minSeats: "", maxSeats: "" });
        }}>
          <DialogContent className="glass-card border-white/20 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl">Edit {getTabLabel()}</DialogTitle>
              <DialogDescription>Update {getTabLabel().toLowerCase()} details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  placeholder={`${getTabLabel()} name`}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>
              {activeTab === "categories" && (
                <>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Category description"
                      value={formData.desc}
                      onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Icon</Label>
                    {formData.icon && (
                      <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={formData.icon}
                          alt="Category Icon"
                          className="w-full h-full object-contain rounded"
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={handleIconUpload}
                      accept="image/png,image/jpeg,image/svg+xml"
                      currentImage={formData.icon}
                      placeholder="Upload category icon"
                      recommendedSize="64x64px PNG/SVG"
                    />
                  </div>
                </>
              )}
              {activeTab === "vehicleTypes" && (
                <>
                  <div className="space-y-2">
                    <Label>Icon</Label>
                    {formData.icon && (
                      <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={formData.icon}
                          alt="Vehicle Icon"
                          className="w-full h-full object-contain rounded"
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={handleIconUpload}
                      accept="image/png,image/jpeg,image/svg+xml"
                      currentImage={formData.icon}
                      placeholder="Upload vehicle icon"
                      recommendedSize="64x64px PNG/SVG"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Vehicle type description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Min Seats</Label>
                      <Input
                        type="number"
                        placeholder="1"
                        value={formData.minSeats}
                        onChange={(e) => setFormData({ ...formData, minSeats: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Seats</Label>
                      <Input
                        type="number"
                        placeholder="8"
                        value={formData.maxSeats}
                        onChange={(e) => setFormData({ ...formData, maxSeats: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                  </div>
                </>
              )}
              {activeTab === "carCompanies" && (
                <>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Car company description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Logo</Label>
                    {formData.logo && (
                      <div className="w-16 h-16 glass-card p-2 rounded-lg mb-3">
                        <img
                          src={formData.logo}
                          alt="Company Logo"
                          className="w-full h-full object-contain rounded"
                        />
                      </div>
                    )}
                    <FileUpload
                      onUpload={handleIconUpload}
                      accept="image/png,image/jpeg,image/svg+xml"
                      currentImage={formData.logo}
                      placeholder="Upload company logo"
                      recommendedSize="64x64px PNG/SVG"
                    />
                  </div>
                </>
              )}
              <Button onClick={handleUpdate} className="w-full metallic-gradient" disabled={loading}>
                {loading ? "Updating..." : `Update ${getTabLabel()}`}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default MasterData;