import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/DataTable";
import { ZoneStatusDialog } from "@/components/ZoneStatusDialog";
import { ZoneDeleteDialog } from "@/components/ZoneDeleteDialog";
import { MapPin, Plus, TrendingUp, Clock, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { useZones } from "@/hooks/useZones";
import { useLocations } from "@/hooks/useLocations";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { ZoneStatus } from "@/store/slices/zones/types";
import { DistanceUnit } from "@/store/slices/global-parameters/types";
import { CURRENCY_SYMBOLS } from "@/lib/utils/units";

const ZoneManagement = () => {
  const { toast } = useToast();
  const { 
    zones, 
    stats,
    loading, 
    error, 
    getZones,
    getZoneStats, 
    createNewZone, 
    updateExistingZone, 
    updateZoneStatus,
    removeZone,
    activateZone, 
    deactivateZone 
  } = useZones();
  
  const { cities, getCities, clearCities, zoneDropdownPagination } = useLocations();
  const { formatCurrencyValue, formatDistanceValue, convertInputToStandardUnits, convertFromStandardUnits, parameters } = useGlobalParameters();
  const [loadingMoreCities, setLoadingMoreCities] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [filterCity, setFilterCity] = useState('');
  const [filterStatus, setFilterStatus] = useState('ACTIVE');
  const [showFilterCityDropdown, setShowFilterCityDropdown] = useState(false);
  
  const currentOffset = zoneDropdownPagination?.offset || 0;
  const totalCitiesCount = zoneDropdownPagination?.total || 0;
  const hasMoreCities = currentOffset + 5 < totalCitiesCount;
  
  useEffect(() => {
    getZones({ status: filterStatus, cityId: filterCity });
    getZoneStats();
  }, [filterStatus, filterCity]);

  const loadInitialCities = async () => {
    setIsLoadingCities(true);
    clearCities();
    await getCities({ limit: 5, offset: 0, keyword: citySearch, status: ['ACTIVE'] });
    setIsLoadingCities(false);
  };

  const loadMoreCities = async () => {
    if (loadingMoreCities || !hasMoreCities || isLoadingCities) return;
    
    setLoadingMoreCities(true);
    const nextOffset = currentOffset + 5;
    await getCities({ limit: 5, offset: nextOffset, keyword: citySearch, status: ['ACTIVE'] });
    setLoadingMoreCities(false);
  };

  const handleCityScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;
    
    if (isNearBottom && hasMoreCities && !loadingMoreCities && !isLoadingCities) {
      loadMoreCities();
    }
  };

  const [showMapPicker, setShowMapPicker] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [showZoneForm, setShowZoneForm] = useState(false);
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [statusDialogZone, setStatusDialogZone] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteDialogZone, setDeleteDialogZone] = useState(null);
  const [zoneForm, setZoneForm] = useState({
    name: '',
    code: '',
    cityId: '',
    zoneType: 'circular', // 'circular' or 'polygonal'
    latitude: '',
    longitude: '',
    radius: '',
    boundaries: '',
    basePrice: '',
    intercityAllowed: true,
    surgeEnabled: true,
    status: ZoneStatus.ACTIVE,
    priority: 1
  });

  const zoneColumns = [
    { key: "name", label: "Zone Name" },
    { key: "code", label: "Zone Code" },
    { 
      key: "city", 
      label: "City",
      render: (value: any) => value?.name || 'N/A'
    },
    { 
      key: "coordinates", 
      label: "Coordinates",
      render: (value: any, row: any) => `${row.latitude}, ${row.longitude}`
    },
    { key: "radius", label: "Radius", render: (value) => formatDistanceValue(value) },
    { 
      key: "status", 
      label: "Status",
      render: (value) => {
        const getStatusVariant = (status: string) => {
          switch (status) {
            case "ACTIVE": return "default";
            case "DEACTIVE": return "secondary";
            case "PENDING": return "outline";
            case "DELETED": return "destructive";
            default: return "outline";
          }
        };
        return (
          <Badge variant={getStatusVariant(value)}>
            {value}
          </Badge>
        );
      }
    },
    { key: "basePrice", label: "Base Price", render: (value) => formatCurrencyValue(value) },
    { key: "priority", label: "Priority" }
  ];

  const statsData = [
    { 
      title: "Total Zones", 
      value: stats?.totalZones?.toString() || "0", 
      change: `+${stats?.zonesThisMonth || 0} this month`,
      icon: MapPin,
      color: "text-blue-400"
    },
    { 
      title: "Active Zones", 
      value: stats?.activeZones?.toString() || "0", 
      change: `+${stats?.activeZonesThisWeek || 0} this week`,
      icon: TrendingUp,
      color: "text-green-400"
    },
    { 
      title: "Online Drivers", 
      value: stats?.onlineDrivers?.toString() || "0", 
      change: `${stats?.totalDrivers || 0} total`,
      icon: Users,
      color: "text-purple-400"
    },
    { 
      title: "Avg Wait Time", 
      value: `${stats?.avgWaitTime || 0}m`, 
      change: `${stats?.waitTimeImprovement || 0}m change`,
      icon: Clock,
      color: "text-orange-400"
    }
  ];

  const handleSaveZone = async () => {
    try {
      const formData: any = {
        name: zoneForm.name,
        code: zoneForm.code,
        cityId: zoneForm.cityId,
        intercityAllowed: zoneForm.intercityAllowed,
        surgeEnabled: zoneForm.surgeEnabled,
        status: zoneForm.status,
        priority: zoneForm.priority
      };

      // Only add basePrice if it has a value
      if (zoneForm.basePrice) {
        formData.basePrice = Number(zoneForm.basePrice);
      }

      if (zoneForm.zoneType === 'circular') {
        const radiusInKm = parameters?.data?.distanceUnit === DistanceUnit.MILES ? Number(zoneForm.radius) * 1.60934 : Number(zoneForm.radius);
        formData.latitude = Number(zoneForm.latitude);
        formData.longitude = Number(zoneForm.longitude);
        formData.radius = radiusInKm;
      } else if (zoneForm.boundaries) {
        formData.boundaries = zoneForm.boundaries;
      }

      console.log('Sending zone data:', formData);
      
      if (selectedZone) {
        await updateExistingZone(selectedZone.id, formData);
        toast({
          title: "Success",
          description: "Zone updated successfully"
        });
      } else {
        await createNewZone(formData);
        toast({
          title: "Success", 
          description: "Zone created successfully"
        });
      }
      setSelectedZone(null);
      setZoneForm({ name: '', code: '', cityId: '', zoneType: 'circular', latitude: '', longitude: '', radius: '', boundaries: '', basePrice: '', intercityAllowed: true, surgeEnabled: true, status: ZoneStatus.ACTIVE, priority: 1 });
      setShowZoneForm(false);
      getZones({ status: filterStatus, cityId: filterCity });
      getZoneStats();
    } catch (error) {
      console.error('Zone creation error:', error);
      toast({
        title: "Error",
        description: "Failed to save zone",
        variant: "destructive"
      });
    }
  };

  const handleToggleZoneStatus = async (zone: any) => {
    setStatusDialogZone(zone);
    setShowStatusDialog(true);
  };

  const handleStatusUpdate = async (id: string, status: ZoneStatus) => {
    try {
      await updateZoneStatus(id, status);
      toast({
        title: "Success",
        description: "Zone status updated successfully"
      });
      getZones({ status: filterStatus, cityId: filterCity });
      getZoneStats();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update zone status",
        variant: "destructive"
      });
    }
  };

  const handleZoneDelete = async (id: string, hard: boolean) => {
    try {
      await removeZone(id, hard);
      toast({
        title: "Success",
        description: `Zone ${hard ? 'permanently deleted' : 'moved to trash'} successfully`
      });
      getZones({ status: filterStatus, cityId: filterCity });
      getZoneStats();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete zone",
        variant: "destructive"
      });
    }
  };

  const handleDeleteClick = (zone: any) => {
    setDeleteDialogZone(zone);
    setShowDeleteDialog(true);
  };

  return (
    <>
      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <MapPin className="w-8 h-8 text-primary" />
              Zone Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage ride zones, pricing, and surge areas
            </p>
          </div>
          <Button onClick={() => {
            setSelectedZone(null);
            setZoneForm({ name: '', code: '', cityId: '', zoneType: 'circular', latitude: '', longitude: '', radius: '', boundaries: '', basePrice: '', intercityAllowed: true, surgeEnabled: true, status: ZoneStatus.ACTIVE, priority: 1 });
            setShowZoneForm(true);
          }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Zone
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <Card key={index} className="glass-card p-6 shine-effect">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-green-400">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-xl bg-secondary/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="zones" className="space-y-6">
          <TabsList className="glass-card">
            <TabsTrigger value="zones">Zones</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="zones" className="space-y-6">
            <DataTable
              columns={zoneColumns}
              data={zones || []}
              onEdit={(zone) => {
                setSelectedZone(zone);
                const zoneType = zone.boundaries ? 'polygonal' : 'circular';
                const displayRadius = parameters?.data?.distanceUnit === DistanceUnit.MILES ? zone.radius * 0.621371 : zone.radius;
                
                setZoneForm({
                  name: zone.name,
                  code: zone.code,
                  cityId: zone.cityId,
                  zoneType,
                  latitude: zone.latitude?.toString() || '',
                  longitude: zone.longitude?.toString() || '',
                  radius: displayRadius?.toString() || '',
                  boundaries: zone.boundaries || '',
                  basePrice: zone.basePrice?.toString() || '',
                  intercityAllowed: zone.intercityAllowed ?? true,
                  surgeEnabled: zone.surgeEnabled ?? true,
                  status: zone.status,
                  priority: zone.priority
                });
                setShowZoneForm(true);
              }}
              onDelete={(zone) => handleDeleteClick(zone)}
              onStatusToggle={(zone) => handleToggleZoneStatus(zone)}
              searchPlaceholder="Search zones..."
              customFilters={
                <>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32 glass-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                      <SelectItem value="DEACTIVE">DEACTIVE</SelectItem>
                      <SelectItem value="PENDING">PENDING</SelectItem>
                      <SelectItem value="DELETED">DELETED</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setShowFilterCityDropdown(!showFilterCityDropdown);
                        if (!showFilterCityDropdown && cities.length === 0) {
                          loadInitialCities();
                        }
                      }}
                      className="flex h-10 w-40 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-card"
                    >
                      <span>{filterCity ? cities.find(c => c.id === filterCity)?.name || 'All Cities' : 'All Cities'}</span>
                      <svg className="h-4 w-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {showFilterCityDropdown && (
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
                        
                        <div className="max-h-[150px] overflow-y-auto hide-scrollbar" onScroll={handleCityScroll}>
                          <div
                            className="px-3 py-2 hover:bg-accent cursor-pointer text-sm border-b"
                            onClick={() => {
                              setFilterCity('');
                              setShowFilterCityDropdown(false);
                            }}
                          >
                            All Cities
                          </div>
                          
                          {isLoadingCities ? (
                            <div className="p-2 text-center text-sm text-muted-foreground">
                              Loading cities...
                            </div>
                          ) : cities.length === 0 ? (
                            <div className="p-2 text-center text-sm text-muted-foreground">
                              No cities found
                            </div>
                          ) : (
                            cities.filter(city => city.status === 'ACTIVE').map((city) => (
                              <div
                                key={city.id}
                                className="px-3 py-2 hover:bg-accent cursor-pointer text-sm"
                                onClick={() => {
                                  setFilterCity(city.id);
                                  setShowFilterCityDropdown(false);
                                }}
                              >
                                {city.name}
                              </div>
                            ))
                          )}
                          
                          {loadingMoreCities && (
                            <div className="p-2 text-center text-sm text-muted-foreground">
                              Loading more cities...
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              }
            />
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Zone Performance</h3>
                <div className="space-y-4">
                  {(zones || []).map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
                      <div>
                        <p className="font-medium">{zone.name}</p>
                        <p className="text-sm text-muted-foreground">{zone.activeDrivers} drivers</p>
                      </div>
                      <Badge variant={zone.surgeMultiplier > 1.5 ? "destructive" : "default"}>
                        {zone.surgeMultiplier}x
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Revenue by Zone</h3>
                <div className="space-y-4">
                  {(zones || []).map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between">
                      <span>{zone.name}</span>
                      <span className="font-medium">${(zone.basePrice * zone.surgeMultiplier * zone.activeDrivers).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Zone Status Dialog */}
        <ZoneStatusDialog
          zone={statusDialogZone}
          open={showStatusDialog}
          onClose={() => {
            setShowStatusDialog(false);
            setStatusDialogZone(null);
          }}
          onStatusUpdate={handleStatusUpdate}
        />

        {/* Zone Delete Dialog */}
        <ZoneDeleteDialog
          zone={deleteDialogZone}
          open={showDeleteDialog}
          onClose={() => {
            setShowDeleteDialog(false);
            setDeleteDialogZone(null);
          }}
          onDelete={handleZoneDelete}
        />

        {/* Zone Form Modal */}
        <Dialog open={showZoneForm} onOpenChange={(open) => {
          setShowZoneForm(open);
          if (!open) {
            clearCities();
            setCitySearch('');
            setShowCityDropdown(false);
          }
        }}>
          <DialogContent className="max-w-2xl max-h-[80vh] glass-card">
            <DialogHeader>
              <DialogTitle>
                {selectedZone ? 'Edit Zone' : 'Create Zone'}
              </DialogTitle>
              <DialogDescription>
                {selectedZone ? 'Update zone details and configuration' : 'Create a new zone for ride management'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
              <div className="space-y-2">
                <Label>Zone Name</Label>
                <Input
                  value={zoneForm.name}
                  onChange={(e) => setZoneForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Downtown Manhattan"
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Zone Code</Label>
                <Input
                  value={zoneForm.code}
                  onChange={(e) => setZoneForm(prev => ({ ...prev, code: e.target.value }))}
                  placeholder="DT01"
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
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
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-card"
                  >
                    <span>{zoneForm.cityId ? cities.find(c => c.id === zoneForm.cityId)?.name || 'Select a city' : 'Select a city'}</span>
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
                      
                      <div 
                        className="max-h-[150px] overflow-y-auto hide-scrollbar"
                        onScroll={handleCityScroll}
                      >
                        {isLoadingCities ? (
                          <div className="p-2 text-center text-sm text-muted-foreground">
                            Loading cities...
                          </div>
                        ) : cities.length === 0 ? (
                          <div className="p-2 text-center text-sm text-muted-foreground">
                            No cities found
                          </div>
                        ) : (
                          cities.filter(city => city.status === 'ACTIVE').map((city) => (
                            <div
                              key={city.id}
                              className="px-3 py-2 hover:bg-accent cursor-pointer text-sm"
                              onClick={() => {
                                setZoneForm(prev => ({ ...prev, cityId: city.id }));
                                setShowCityDropdown(false);
                              }}
                            >
                              {city.name}
                            </div>
                          ))
                        )}
                        
                        {loadingMoreCities && (
                          <div className="p-2 text-center text-sm text-muted-foreground">
                            Loading more cities...
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Zone Type</Label>
                <Select value={zoneForm.zoneType} onValueChange={(value) => setZoneForm(prev => ({ ...prev, zoneType: value }))}>
                  <SelectTrigger className="glass-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="circular">Circular Zone</SelectItem>
                    <SelectItem value="polygonal">Polygonal Zone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {zoneForm.zoneType === 'circular' ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Latitude</Label>
                      <Input
                        type="number"
                        step="0.000001"
                        value={zoneForm.latitude}
                        onChange={(e) => setZoneForm(prev => ({ ...prev, latitude: e.target.value }))}
                        placeholder="40.7128"
                        className="glass-card"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Longitude</Label>
                      <Input
                        type="number"
                        step="0.000001"
                        value={zoneForm.longitude}
                        onChange={(e) => setZoneForm(prev => ({ ...prev, longitude: e.target.value }))}
                        placeholder="-74.0060"
                        className="glass-card"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowMapPicker(true)}
                      className="flex-1"
                    >
                      📍 Pick from Map
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Radius ({parameters?.data?.distanceUnit === DistanceUnit.MILES ? 'miles' : 'km'})</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={zoneForm.radius}
                      onChange={(e) => setZoneForm(prev => ({ ...prev, radius: e.target.value }))}
                      className="glass-card"
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <Label>Polygonal Boundaries</Label>
                  <textarea
                    value={zoneForm.boundaries}
                    onChange={(e) => setZoneForm(prev => ({ ...prev, boundaries: e.target.value }))}
                    placeholder='[[40.7128,-74.0060],[40.7228,-74.0160],[40.7328,-74.0260],[40.7128,-74.0060]]'
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-card"
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">Enter coordinates as JSON array format</p>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowMapPicker(true)}
                    className="w-full mt-2"
                  >
                    🗺️ Draw Polygon on Map
                  </Button>
                </div>
              )}
              <div className="space-y-2">
                <Label>Base Price ({CURRENCY_SYMBOLS[parameters?.data?.defaultCurrency] || '₹'})</Label>
                <Input
                  type="number"
                  step={`0.${'0'.repeat(Math.max(0, (parameters?.data?.decimalPlaces || 1) - 1))}1`}
                  value={zoneForm.basePrice}
                  onChange={(e) => setZoneForm(prev => ({ ...prev, basePrice: e.target.value }))}
                  className="glass-card"
                />
              </div>

              <div className="space-y-2">
                <Label>Priority</Label>
                <Input
                  type="number"
                  min="1"
                  value={zoneForm.priority}
                  onChange={(e) => setZoneForm(prev => ({ ...prev, priority: parseInt(e.target.value) || 1 }))}
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={zoneForm.status} onValueChange={(value) => setZoneForm(prev => ({ ...prev, status: value as ZoneStatus }))}>
                  <SelectTrigger className="glass-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ZoneStatus.ACTIVE}>ACTIVE</SelectItem>
                    <SelectItem value={ZoneStatus.DEACTIVE}>INACTIVE</SelectItem>
                    <SelectItem value={ZoneStatus.PENDING}>PENDING</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={zoneForm.intercityAllowed}
                    onCheckedChange={(checked) => setZoneForm(prev => ({ ...prev, intercityAllowed: checked }))}
                  />
                  <Label>Allow Intercity Service</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={zoneForm.surgeEnabled}
                    onCheckedChange={(checked) => setZoneForm(prev => ({ ...prev, surgeEnabled: checked }))}
                  />
                  <Label>Enable Surge Pricing</Label>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={handleSaveZone} className="flex-1">
                  {selectedZone ? 'Update Zone' : 'Create Zone'}
                </Button>
                <Button variant="outline" onClick={() => setShowZoneForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Map Picker Modal */}
        <Dialog open={showMapPicker} onOpenChange={setShowMapPicker}>
          <DialogContent className="max-w-4xl h-[600px] glass-card">
            <DialogHeader>
              <DialogTitle>
                {zoneForm.zoneType === 'circular' ? 'Select Zone Location' : 'Draw Polygon Zone'}
              </DialogTitle>
              <DialogDescription>
                {zoneForm.zoneType === 'circular' 
                  ? 'Click on the map to select coordinates for the zone'
                  : 'Click on the map to draw polygon boundaries for the zone'
                }
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-600 mb-4">Map Integration Placeholder</p>
                {zoneForm.zoneType === 'circular' ? (
                  <>
                    <p className="text-sm text-gray-500 mb-4">Click on the map to select coordinates</p>
                    <Button onClick={() => {
                      const lat = 40.7128 + (Math.random() - 0.5) * 0.01;
                      const lng = -74.0060 + (Math.random() - 0.5) * 0.01;
                      setZoneForm(prev => ({ ...prev, latitude: lat.toString(), longitude: lng.toString() }));
                      setShowMapPicker(false);
                      toast({
                        title: "Location Selected",
                        description: `Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}`
                      });
                    }}>
                      Simulate Map Click
                    </Button>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-500 mb-4">Click multiple points to draw polygon</p>
                    <Button onClick={() => {
                      const polygon = [
                        [40.7128, -74.0060],
                        [40.7228, -74.0160], 
                        [40.7328, -74.0260],
                        [40.7128, -74.0060]
                      ];
                      setZoneForm(prev => ({ ...prev, boundaries: JSON.stringify(polygon) }));
                      setShowMapPicker(false);
                      toast({
                        title: "Polygon Drawn",
                        description: "Polygon boundaries have been set"
                      });
                    }}>
                      Simulate Polygon Drawing
                    </Button>
                  </>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
    </>
  );
};

export default ZoneManagement;