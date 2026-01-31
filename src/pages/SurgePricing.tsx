import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { DataTable } from "@/components/DataTable";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, MapPin, Clock, DollarSign, Plus, Activity } from "lucide-react";

const SurgePricing = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsDialogOpen(false);
      toast({
        title: "Surge Rule Saved",
        description: "The surge pricing rule has been configured successfully.",
      });
    }, 1500);
  };

  const demandData = [
    { id: 1, zone: "Downtown", demand: "High", currentMultiplier: "2.5x", rides: 124, drivers: 45, status: "Active" },
    { id: 2, zone: "Airport", demand: "Very High", currentMultiplier: "3.0x", rides: 89, drivers: 28, status: "Active" },
    { id: 3, zone: "Suburbs", demand: "Normal", currentMultiplier: "1.0x", rides: 34, drivers: 42, status: "Active" },
    { id: 4, zone: "Business District", demand: "High", currentMultiplier: "2.2x", rides: 67, drivers: 31, status: "Active" },
  ];

  const timeBasedRules = [
    { id: 1, name: "Morning Rush", time: "7:00 AM - 9:00 AM", multiplier: "1.8x", days: "Mon-Fri", status: "Active" },
    { id: 2, name: "Evening Peak", time: "5:00 PM - 7:00 PM", multiplier: "2.0x", days: "Mon-Fri", status: "Active" },
    { id: 3, name: "Weekend Nights", time: "10:00 PM - 2:00 AM", multiplier: "2.5x", days: "Fri-Sat", status: "Active" },
    { id: 4, name: "Lunch Hour", time: "12:00 PM - 2:00 PM", multiplier: "1.5x", days: "Mon-Fri", status: "Active" },
  ];

  const locationRules = [
    { id: 1, location: "Airport Zone", baseMultiplier: "1.5x", peakMultiplier: "3.0x", radius: "5 km", status: "Active" },
    { id: 2, location: "Train Station", baseMultiplier: "1.3x", peakMultiplier: "2.5x", radius: "3 km", status: "Active" },
    { id: 3, location: "Entertainment District", baseMultiplier: "1.4x", peakMultiplier: "2.8x", radius: "4 km", status: "Active" },
    { id: 4, location: "Shopping Mall", baseMultiplier: "1.2x", peakMultiplier: "2.0x", radius: "2 km", status: "Active" },
  ];

  const demandColumns = [
    { key: "zone", label: "Zone" },
    { 
      key: "demand", 
      label: "Demand Level",
      render: (value: string) => (
        <Badge variant={value === "Very High" ? "destructive" : value === "High" ? "default" : "secondary"}>
          {value}
        </Badge>
      )
    },
    { key: "currentMultiplier", label: "Current Multiplier" },
    { key: "rides", label: "Active Rides" },
    { key: "drivers", label: "Available Drivers" },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "Active" ? "default" : "secondary"}>{value}</Badge>
      )
    },
  ];

  const timeColumns = [
    { key: "name", label: "Rule Name" },
    { key: "time", label: "Time Range" },
    { key: "multiplier", label: "Multiplier" },
    { key: "days", label: "Days" },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "Active" ? "default" : "secondary"}>{value}</Badge>
      )
    },
  ];

  const locationColumns = [
    { key: "location", label: "Location" },
    { key: "baseMultiplier", label: "Base Multiplier" },
    { key: "peakMultiplier", label: "Peak Multiplier" },
    { key: "radius", label: "Radius" },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "Active" ? "default" : "secondary"}>{value}</Badge>
      )
    },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Saving surge pricing rules..." />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Surge Pricing Engine</h1>
            <p className="text-muted-foreground mt-2">
              Manage dynamic pricing with real-time demand analysis
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Surge Rule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Configure Surge Pricing Rule</DialogTitle>
                <DialogDescription>
                  Set up location-based or time-based surge pricing rules
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Rule Type</Label>
                    <Select defaultValue="location">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="location">Location-Based</SelectItem>
                        <SelectItem value="time">Time-Based</SelectItem>
                        <SelectItem value="demand">Demand-Based</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Rule Name</Label>
                    <Input placeholder="e.g., Airport Peak Hours" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Base Multiplier</Label>
                      <Input type="number" step="0.1" min="1" defaultValue="1.5" />
                    </div>
                    <div className="space-y-2">
                      <Label>Peak Multiplier</Label>
                      <Input type="number" step="0.1" min="1" defaultValue="3.0" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Location/Zone</Label>
                    <Select defaultValue="airport">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="airport">Airport Zone</SelectItem>
                        <SelectItem value="downtown">Downtown</SelectItem>
                        <SelectItem value="suburbs">Suburbs</SelectItem>
                        <SelectItem value="business">Business District</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Time</Label>
                      <Input type="time" defaultValue="07:00" />
                    </div>
                    <div className="space-y-2">
                      <Label>End Time</Label>
                      <Input type="time" defaultValue="09:00" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Active Days</Label>
                    <div className="flex gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                        <Button key={day} variant="outline" size="sm">{day}</Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Demand Threshold (rides/drivers ratio)</Label>
                    <Input type="number" step="0.1" min="1" defaultValue="2.5" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Rule</Label>
                      <p className="text-sm text-muted-foreground">
                        Activate this surge pricing rule
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Rule</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Surge Zones</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+3 from last hour</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Multiplier</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.1x</div>
              <p className="text-xs text-muted-foreground">Across all zones</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue Impact</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+42%</div>
              <p className="text-xs text-muted-foreground">Today vs average</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Rules</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">12 location, 6 time-based</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="realtime" className="space-y-4">
          <TabsList>
            <TabsTrigger value="realtime">Real-Time Demand</TabsTrigger>
            <TabsTrigger value="time">Time-Based Rules</TabsTrigger>
            <TabsTrigger value="location">Location-Based Rules</TabsTrigger>
            <TabsTrigger value="settings">Global Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="realtime" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Live Demand Analysis</CardTitle>
                <CardDescription>
                  Real-time surge pricing based on current demand
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={demandColumns} data={demandData} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="time" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Time-Based Surge Rules</CardTitle>
                <CardDescription>
                  Configure pricing multipliers for specific time periods
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={timeColumns} data={timeBasedRules} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Location-Based Rules</CardTitle>
                <CardDescription>
                  Set dynamic pricing for high-demand locations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={locationColumns} data={locationRules} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Global Surge Settings</CardTitle>
                <CardDescription>
                  Configure platform-wide surge pricing parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Maximum Multiplier Cap</Label>
                    <Input type="number" step="0.1" min="1" defaultValue="5.0" />
                    <p className="text-xs text-muted-foreground">Highest allowed surge multiplier</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Minimum Multiplier</Label>
                    <Input type="number" step="0.1" min="1" defaultValue="1.0" />
                    <p className="text-xs text-muted-foreground">Base pricing multiplier</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Demand Calculation Window</Label>
                    <Select defaultValue="5">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 minute</SelectItem>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="10">10 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">Update frequency for demand analysis</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Surge Notification Threshold</Label>
                    <Input type="number" step="0.1" min="1" defaultValue="2.0" />
                    <p className="text-xs text-muted-foreground">Notify drivers when surge reaches this level</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Automatic Surge</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically activate surge pricing based on demand
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Surge to Users</Label>
                      <p className="text-sm text-muted-foreground">
                        Display current surge multiplier to riders
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Weather-Based Surge</Label>
                      <p className="text-sm text-muted-foreground">
                        Increase prices during bad weather conditions
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Button onClick={handleSave}>Save Global Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SurgePricing;
