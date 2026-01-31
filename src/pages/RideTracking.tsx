import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { MapPin, Navigation, Clock, User, Car, Phone, DollarSign, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface ActiveRide {
  id: string;
  user: { name: string; phone: string; rating: number };
  driver: { name: string; phone: string; rating: number; vehicle: string };
  pickup: { lat: number; lng: number; address: string };
  dropoff: { lat: number; lng: number; address: string };
  status: "Pending" | "Driver Assigned" | "Pickup" | "Ongoing" | "Completed";
  eta: string;
  distance: string;
  fare: string;
  startTime: string;
}

const RideTracking = () => {
  const [mapboxToken, setMapboxToken] = useState("");
  const [mapInitialized, setMapInitialized] = useState(false);
  const [selectedRide, setSelectedRide] = useState<ActiveRide | null>(null);

  const [activeRides] = useState<ActiveRide[]>([
    {
      id: "RD-2150",
      user: { name: "John Doe", phone: "+1234567890", rating: 4.8 },
      driver: { name: "Mike Smith", phone: "+1234567891", rating: 4.9, vehicle: "Toyota Camry - ABC123" },
      pickup: { lat: 37.7749, lng: -122.4194, address: "123 Main St, San Francisco" },
      dropoff: { lat: 37.7849, lng: -122.4094, address: "456 Market St, San Francisco" },
      status: "Ongoing",
      eta: "8 mins",
      distance: "3.2 km",
      fare: "$18.50",
      startTime: "10:30 AM"
    },
    {
      id: "RD-2151",
      user: { name: "Jane Cooper", phone: "+1234567892", rating: 4.5 },
      driver: { name: "Sarah Wilson", phone: "+1234567893", rating: 4.7, vehicle: "Honda Accord - XYZ789" },
      pickup: { lat: 37.7649, lng: -122.4294, address: "789 Oak Ave, San Francisco" },
      dropoff: { lat: 37.7949, lng: -122.3994, address: "321 Pine St, San Francisco" },
      status: "Driver Assigned",
      eta: "5 mins",
      distance: "2.8 km",
      fare: "$15.20",
      startTime: "10:45 AM"
    },
  ]);

  useEffect(() => {
    if (selectedRide) {
      setSelectedRide(activeRides.find(r => r.id === selectedRide.id) || null);
    }
  }, [activeRides, selectedRide]);

  const initializeMap = () => {
    if (!mapboxToken) {
      toast.error("Please enter a valid Mapbox token");
      return;
    }
    setMapInitialized(true);
    toast.success("Map initialized successfully");
    if (activeRides.length > 0) {
      setSelectedRide(activeRides[0]);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-500/20 text-yellow-400";
      case "Driver Assigned": return "bg-blue-500/20 text-blue-400";
      case "Pickup": return "bg-purple-500/20 text-purple-400";
      case "Ongoing": return "bg-green-500/20 text-green-400";
      case "Completed": return "bg-gray-500/20 text-gray-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Navigation className="w-8 h-8 text-primary" />
              Live Ride Tracking
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor active rides in real-time with GPS tracking
            </p>
          </div>
          <Badge className="text-lg px-4 py-2">
            {activeRides.length} Active Rides
          </Badge>
        </div>

        {!mapInitialized ? (
          <Card className="glass-card p-8">
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-center space-y-2">
                <AlertCircle className="w-12 h-12 text-primary mx-auto" />
                <h3 className="text-lg font-semibold">Mapbox Integration Required</h3>
                <p className="text-sm text-muted-foreground">
                  Enter your Mapbox public token to enable real-time ride tracking with maps.
                  Get your token from <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
                </p>
              </div>
              <div className="space-y-2">
                <Label>Mapbox Public Token</Label>
                <Input
                  type="password"
                  value={mapboxToken}
                  onChange={(e) => setMapboxToken(e.target.value)}
                  placeholder="pk.ey..."
                  className="glass-card"
                />
              </div>
              <Button onClick={initializeMap} className="w-full">
                Initialize Map
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Area */}
            <div className="lg:col-span-2">
              <Card className="glass-card p-4 h-[600px]">
                <div className="relative w-full h-full rounded-lg bg-secondary/30 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="w-16 h-16 text-primary mx-auto" />
                    <p className="text-lg font-semibold">Map View</p>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Live map with driver locations, routes, and geofencing will appear here
                    </p>
                    {selectedRide && (
                      <div className="mt-4 p-4 glass-card rounded-lg">
                        <p className="text-sm font-medium mb-2">Route Details</p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <p>📍 Pickup: {selectedRide.pickup.address}</p>
                          <p>🎯 Dropoff: {selectedRide.dropoff.address}</p>
                          <p>🚗 Distance: {selectedRide.distance}</p>
                          <p>⏱️ ETA: {selectedRide.eta}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>

            {/* Active Rides List */}
            <div className="space-y-4">
              <Card className="glass-card p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Car className="w-5 h-5 text-primary" />
                  Active Rides
                </h3>
                <div className="space-y-3">
                  {activeRides.map((ride) => (
                    <Card
                      key={ride.id}
                      className={`p-4 cursor-pointer transition-all ${
                        selectedRide?.id === ride.id
                          ? "border-primary bg-primary/5"
                          : "border-white/10 hover:border-white/20"
                      }`}
                      onClick={() => setSelectedRide(ride)}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-sm font-medium">{ride.id}</span>
                          <Badge className={getStatusColor(ride.status)}>
                            {ride.status}
                          </Badge>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex items-center gap-2">
                            <User className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs">{ride.user.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Car className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs">{ride.driver.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-primary">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs font-semibold">ETA: {ride.eta}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>

              {/* Ride Details */}
              {selectedRide && (
                <Card className="glass-card p-4">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    Ride Details
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">User</Label>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{selectedRide.user.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          {selectedRide.user.phone}
                        </div>
                        <p className="text-xs">⭐ {selectedRide.user.rating}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">Driver</Label>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{selectedRide.driver.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          {selectedRide.driver.phone}
                        </div>
                        <p className="text-xs">{selectedRide.driver.vehicle}</p>
                        <p className="text-xs">⭐ {selectedRide.driver.rating}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">Trip Info</Label>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Distance</span>
                          <span className="font-medium">{selectedRide.distance}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ETA</span>
                          <span className="font-medium text-primary">{selectedRide.eta}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Fare</span>
                          <span className="font-semibold text-lg">{selectedRide.fare}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Started</span>
                          <span className="font-medium">{selectedRide.startTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2">
                      <Button variant="outline" className="w-full gap-2">
                        <Phone className="w-4 h-4" />
                        Contact Driver
                      </Button>
                      <Button variant="destructive" className="w-full">
                        Cancel Ride
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default RideTracking;