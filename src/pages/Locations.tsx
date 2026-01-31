import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Plus, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { useLocations } from "@/hooks/useLocations";
import type { Country, State, City } from "@/store/slices/locations/types";

const Locations = () => {
  const { toast } = useToast();
  const { 
    countries, 
    states, 
    cities, 
    loading, 
    countriesPagination,
    statesPagination,
    citiesPagination,
    getCountries, 
    getStates, 
    getCities,
    createNewCountry,
    createNewState,
    createNewCity,
    updateExistingCountry,
    updateExistingState,
    updateExistingCity,
    updateCountryStatusAction,
    updateStateStatusAction,
    updateCityStatusAction,
    deleteCountryAction,
    deleteStateAction,
    deleteCityAction
  } = useLocations();

  const [activeTab, setActiveTab] = useState("countries");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Country | State | City | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    countryId: "",
    stateId: "",
  });
  const [statusFilter, setStatusFilter] = useState<string>("ACTIVE");

  useEffect(() => {
    const statusParam = { status: ["ACTIVE"] };
    Promise.all([
      getCountries({ page: 1, limit: 10, ...statusParam }),
      getStates({ page: 1, limit: 10, ...statusParam }),
      getCities({ page: 1, limit: 10, ...statusParam })
    ]);
  }, []);

  const loadData = async () => {
    const statusParam = statusFilter !== "all" ? { status: [statusFilter] } : {};
    await Promise.all([
      getCountries({ page: 1, limit: 10, ...statusParam }),
      getStates({ page: 1, limit: 10, ...statusParam }),
      getCities({ page: 1, limit: 10, ...statusParam })
    ]);
  };

  const countryColumns = [
    { key: "name", label: "Country Name" },
    { key: "code", label: "Country Code" },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            value === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
    { 
      key: "createdAt", 
      label: "Created At",
      render: (value: string) => new Date(value).toLocaleDateString()
    },
  ];

  const stateColumns = [
    { key: "name", label: "State Name" },
    { key: "code", label: "State Code" },
    { 
      key: "country", 
      label: "Country",
      render: (value: any) => value?.name || 'N/A'
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            value === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const cityColumns = [
    { key: "name", label: "City Name" },
    { key: "code", label: "City Code" },
    { 
      key: "state", 
      label: "State",
      render: (value: any) => value?.name || 'N/A'
    },
    { 
      key: "country", 
      label: "Country",
      render: (value: any) => value?.name || 'N/A'
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            value === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
  ];

  const refreshData = () => {
    loadData();
  };

  const handlePageChange = (type: 'countries' | 'states' | 'cities', page: number) => {
    const statusParam = statusFilter !== "all" ? { status: [statusFilter] } : {};
    if (type === 'countries') getCountries({ page, limit: 10, ...statusParam });
    if (type === 'states') getStates({ page, limit: 10, ...statusParam });
    if (type === 'cities') getCities({ page, limit: 10, ...statusParam });
  };

  const getPaginationInfo = (type: 'countries' | 'states' | 'cities') => {
    const paginationMap = {
      countries: countriesPagination,
      states: statesPagination,
      cities: citiesPagination
    };
    const pagination = paginationMap[type];
    return {
      total: pagination?.total || 0,
      current: pagination?.page || 1,
      totalPages: pagination?.totalPages || 1
    };
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
  };

  useEffect(() => {
    loadData();
  }, [statusFilter]);

  useEffect(() => {
    if (formData.countryId && (activeTab === "cities" || isCreateOpen)) {
      getStates({ countryId: [formData.countryId], limit: 100 });
    }
  }, [formData.countryId, activeTab, isCreateOpen]);

  const handleCreate = async () => {
    try {
      if (activeTab === "countries") {
        await createNewCountry({
          name: formData.name,
          code: formData.code,
        });
      } else if (activeTab === "states") {
        await createNewState({
          name: formData.name,
          code: formData.code,
          countryId: formData.countryId,
        });
      } else if (activeTab === "cities") {
        await createNewCity({
          name: formData.name,
          code: formData.code,
          stateId: formData.stateId,
          countryId: formData.countryId,
        });
      }

      toast({
        title: "Created Successfully",
        description: `${activeTab.slice(0, -1)} created successfully`,
      });
      setIsCreateOpen(false);
      setFormData({ name: "", code: "", countryId: "", stateId: "" });
      setStatusFilter("PENDING");
      refreshData();
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to create ${activeTab.slice(0, -1)}`,
        variant: "destructive",
      });
    }
  };

  const handleUpdate = async () => {
    if (!selectedItem) return;
    
    try {
      if (activeTab === "countries") {
        await updateExistingCountry({
          id: selectedItem.id,
          name: formData.name,
          code: formData.code,
        });
      } else if (activeTab === "states") {
        await updateExistingState({
          id: selectedItem.id,
          name: formData.name,
          code: formData.code,
          countryId: formData.countryId,
        });
      } else if (activeTab === "cities") {
        await updateExistingCity({
          id: selectedItem.id,
          name: formData.name,
          code: formData.code,
          stateId: formData.stateId,
          countryId: formData.countryId,
        });
      }

      toast({
        title: "Updated Successfully",
        description: `${activeTab.slice(0, -1)} updated successfully`,
      });
      setIsEditOpen(false);
      setSelectedItem(null);
      setFormData({ name: "", code: "", countryId: "", stateId: "" });
      refreshData();
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to update ${activeTab.slice(0, -1)}`,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (item: Country | State | City) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      code: item.code,
      countryId: (item as State | City).countryId || "",
      stateId: (item as City).stateId || "",
    });
    setIsEditOpen(true);
  };

  const handleStatusToggle = async (item: Country | State | City) => {
    try {
      let newStatus;
      if (item.status === 'PENDING') {
        newStatus = 'ACTIVE';
      } else if (item.status === 'ACTIVE') {
        newStatus = 'DEACTIVE';
      } else if (item.status === 'DEACTIVE') {
        newStatus = 'ACTIVE';
      } else {
        return;
      }
      
      if (activeTab === "countries") {
        await updateCountryStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "states") {
        await updateStateStatusAction({ id: item.id, status: newStatus });
      } else if (activeTab === "cities") {
        await updateCityStatusAction({ id: item.id, status: newStatus });
      }

      toast({
        title: "Status Updated",
        description: `Status changed to ${newStatus}`,
      });
      setStatusFilter(newStatus);
      refreshData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (item: Country | State | City) => {
    try {
      if (activeTab === "countries") {
        await deleteCountryAction(item.id);
      } else if (activeTab === "states") {
        await deleteStateAction(item.id);
      } else if (activeTab === "cities") {
        await deleteCityAction(item.id);
      }

      toast({
        title: "Deleted Successfully",
        description: `${activeTab.slice(0, -1)} deleted successfully`,
      });
      refreshData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete",
        variant: "destructive",
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <MapPin className="w-8 h-8" />
              Locations Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage countries, states, and cities</p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="metallic-gradient">
                <Plus className="w-4 h-4 mr-2" />
                Add {activeTab.slice(0, -1)}
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create {activeTab.slice(0, -1)}</DialogTitle>
                <DialogDescription>Add a new {activeTab.slice(0, -1)} to the system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    placeholder={`${activeTab.slice(0, -1)} name`}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Code</Label>
                  <Input
                    placeholder={`${activeTab.slice(0, -1)} code`}
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                {activeTab === "states" && (
                  <div className="space-y-2">
                    <Label>Country</Label>
                    <Select value={formData.countryId} onValueChange={(v) => setFormData({ ...formData, countryId: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {countries.filter(c => c.status === 'ACTIVE').map((country) => (
                          <SelectItem key={country.id} value={country.id}>{country.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                {activeTab === "cities" && (
                  <>
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Select value={formData.countryId} onValueChange={(v) => setFormData({ ...formData, countryId: v, stateId: "" })}>
                        <SelectTrigger className="glass-card border-white/20">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent className="glass-card border-white/20">
                          {countries.filter(c => c.status === 'ACTIVE').map((country) => (
                            <SelectItem key={country.id} value={country.id}>{country.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>State</Label>
                      <Select value={formData.stateId} onValueChange={(v) => setFormData({ ...formData, stateId: v })}>
                        <SelectTrigger className="glass-card border-white/20">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent className="glass-card border-white/20">
                          {states.filter(s => s.country?.id === formData.countryId).map((state) => (
                            <SelectItem key={state.id} value={state.id}>{state.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
                <Button onClick={handleCreate} className="w-full metallic-gradient" disabled={loading}>
                  {loading ? "Creating..." : `Create ${activeTab.slice(0, -1)}`}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="countries">Countries</TabsTrigger>
            <TabsTrigger value="states">States</TabsTrigger>
            <TabsTrigger value="cities">Cities</TabsTrigger>
          </TabsList>

          <TabsContent value="countries" className="space-y-4">
            <DataTable
              columns={countryColumns}
              data={countries}
              searchPlaceholder="Search countries..."
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusToggle={handleStatusToggle}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-white/20">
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
                Showing {((getPaginationInfo('countries').current - 1) * 10) + 1} to {Math.min(getPaginationInfo('countries').current * 10, getPaginationInfo('countries').total)} of {getPaginationInfo('countries').total} countries
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('countries', getPaginationInfo('countries').current - 1)}
                  disabled={getPaginationInfo('countries').current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('countries', getPaginationInfo('countries').current + 1)}
                  disabled={getPaginationInfo('countries').current === getPaginationInfo('countries').totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="states" className="space-y-4">
            <DataTable
              columns={stateColumns}
              data={states}
              searchPlaceholder="Search states..."
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusToggle={handleStatusToggle}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-white/20">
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
                Showing {((getPaginationInfo('states').current - 1) * 10) + 1} to {Math.min(getPaginationInfo('states').current * 10, getPaginationInfo('states').total)} of {getPaginationInfo('states').total} states
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('states', getPaginationInfo('states').current - 1)}
                  disabled={getPaginationInfo('states').current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('states', getPaginationInfo('states').current + 1)}
                  disabled={getPaginationInfo('states').current === getPaginationInfo('states').totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cities" className="space-y-4">
            <DataTable
              columns={cityColumns}
              data={cities}
              searchPlaceholder="Search cities..."
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusToggle={handleStatusToggle}
              loading={loading}
              customFilters={
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger className="w-40 glass-card border-white/20">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-white/20">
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
                Showing {((getPaginationInfo('cities').current - 1) * 10) + 1} to {Math.min(getPaginationInfo('cities').current * 10, getPaginationInfo('cities').total)} of {getPaginationInfo('cities').total} cities
              </p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('cities', getPaginationInfo('cities').current - 1)}
                  disabled={getPaginationInfo('cities').current === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange('cities', getPaginationInfo('cities').current + 1)}
                  disabled={getPaginationInfo('cities').current === getPaginationInfo('cities').totalPages}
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
          setFormData({ name: "", code: "", countryId: "", stateId: "" });
        }}>
          <DialogContent className="glass-card border-white/20 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl">Edit {activeTab.slice(0, -1)}</DialogTitle>
              <DialogDescription>Update {activeTab.slice(0, -1)} details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  placeholder={`${activeTab.slice(0, -1)} name`}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label>Code</Label>
                <Input
                  placeholder={`${activeTab.slice(0, -1)} code`}
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>
              {activeTab === "states" && (
                <div className="space-y-2">
                  <Label>Country</Label>
                  <Select value={formData.countryId} onValueChange={(v) => setFormData({ ...formData, countryId: v })}>
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/20">
                      {countries.map((country) => (
                        <SelectItem key={country.id} value={country.id}>{country.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {activeTab === "cities" && (
                <>
                  <div className="space-y-2">
                    <Label>Country</Label>
                    <Select value={formData.countryId} onValueChange={(v) => setFormData({ ...formData, countryId: v, stateId: "" })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {countries.map((country) => (
                          <SelectItem key={country.id} value={country.id}>{country.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Select value={formData.stateId} onValueChange={(v) => setFormData({ ...formData, stateId: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {states.filter(s => s.country?.id === formData.countryId).map((state) => (
                          <SelectItem key={state.id} value={state.id}>{state.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
              <Button onClick={handleUpdate} className="w-full metallic-gradient" disabled={loading}>
                {loading ? "Updating..." : `Update ${activeTab.slice(0, -1)}`}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Locations;