import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Wallet, Users, TrendingUp, DollarSign, MapPin } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LiveTransaction {
  id: string;
  type: "recharge" | "payment" | "refund";
  user: string;
  amount: number;
  timestamp: Date;
}

interface LiveDriver {
  id: string;
  name: string;
  status: "online" | "offline" | "busy";
  location: string;
  timestamp: Date;
}

interface LiveRide {
  id: string;
  passenger: string;
  driver: string;
  pickup: string;
  dropoff: string;
  amount: number;
  timestamp: Date;
}

const LiveDashboard = () => {
  const [transactions, setTransactions] = useState<LiveTransaction[]>([]);
  const [drivers, setDrivers] = useState<LiveDriver[]>([]);
  const [rides, setRides] = useState<LiveRide[]>([]);
  const [stats, setStats] = useState({
    activeDrivers: 142,
    onlineUsers: 3847,
    todayRevenue: 45280,
    activeRides: 38,
  });

  // Simulate WebSocket updates
  useEffect(() => {
    const generateTransaction = () => {
      const types: Array<"recharge" | "payment" | "refund"> = ["recharge", "payment", "refund"];
      const users = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Wilson", "Tom Brown"];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        type: types[Math.floor(Math.random() * types.length)],
        user: users[Math.floor(Math.random() * users.length)],
        amount: Math.floor(Math.random() * 100) + 10,
        timestamp: new Date(),
      };
    };

    const generateDriver = () => {
      const names = ["Alex Turner", "Maria Garcia", "David Lee", "Emma Wilson", "James Brown"];
      const statuses: Array<"online" | "offline" | "busy"> = ["online", "offline", "busy"];
      const locations = ["Downtown", "Airport", "City Center", "Suburb A", "Mall District"];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        name: names[Math.floor(Math.random() * names.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        timestamp: new Date(),
      };
    };

    const generateRide = () => {
      const passengers = ["John D.", "Jane S.", "Mike J.", "Sarah W.", "Tom B."];
      const drivers = ["Driver #124", "Driver #456", "Driver #789", "Driver #321", "Driver #654"];
      const locations = ["123 Main St", "456 Oak Ave", "789 Pine Rd", "321 Elm St", "654 Maple Dr"];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        passenger: passengers[Math.floor(Math.random() * passengers.length)],
        driver: drivers[Math.floor(Math.random() * drivers.length)],
        pickup: locations[Math.floor(Math.random() * locations.length)],
        dropoff: locations[Math.floor(Math.random() * locations.length)],
        amount: Math.floor(Math.random() * 50) + 15,
        timestamp: new Date(),
      };
    };

    // Simulate real-time updates
    const transactionInterval = setInterval(() => {
      setTransactions(prev => [generateTransaction(), ...prev].slice(0, 20));
      setStats(prev => ({
        ...prev,
        todayRevenue: prev.todayRevenue + Math.floor(Math.random() * 100),
      }));
    }, 3000);

    const driverInterval = setInterval(() => {
      setDrivers(prev => [generateDriver(), ...prev].slice(0, 15));
      setStats(prev => ({
        ...prev,
        activeDrivers: prev.activeDrivers + (Math.random() > 0.5 ? 1 : -1),
      }));
    }, 5000);

    const rideInterval = setInterval(() => {
      setRides(prev => [generateRide(), ...prev].slice(0, 15));
      setStats(prev => ({
        ...prev,
        activeRides: Math.max(1, prev.activeRides + (Math.random() > 0.5 ? 1 : -1)),
      }));
    }, 4000);

    // Initialize with some data
    setTransactions([generateTransaction(), generateTransaction()]);
    setDrivers([generateDriver(), generateDriver()]);
    setRides([generateRide(), generateRide()]);

    return () => {
      clearInterval(transactionInterval);
      clearInterval(driverInterval);
      clearInterval(rideInterval);
    };
  }, []);

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "recharge": return "text-green-500";
      case "payment": return "text-blue-500";
      case "refund": return "text-red-500";
      default: return "text-muted-foreground";
    }
  };

  const getDriverStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "busy": return "bg-yellow-500";
      case "offline": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Activity className="w-8 h-8" />
              Live Dashboard
            </h1>
            <p className="text-muted-foreground">Real-time monitoring of wallet transactions, driver status, and ride bookings</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Live Updates Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                Active Drivers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">{stats.activeDrivers}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently online</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-500" />
                Online Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-500">{stats.onlineUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Active now</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-500" />
                Today's Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">${stats.todayRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">And counting...</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-500" />
                Active Rides
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">{stats.activeRides}</div>
              <p className="text-xs text-muted-foreground mt-1">In progress</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Live Wallet Transactions
              </CardTitle>
              <CardDescription>Real-time transaction feed</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="p-3 glass-card rounded-lg animate-fade-in">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{tx.user}</span>
                        <Badge variant={tx.type === "recharge" ? "default" : tx.type === "payment" ? "secondary" : "destructive"}>
                          {tx.type}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className={`font-bold ${getTransactionColor(tx.type)}`}>
                          ${tx.amount.toFixed(2)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {tx.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Driver Status Updates
              </CardTitle>
              <CardDescription>Real-time driver activity</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {drivers.map((driver) => (
                    <div key={driver.id} className="p-3 glass-card rounded-lg animate-fade-in">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{driver.name}</span>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getDriverStatusColor(driver.status)}`}></div>
                          <span className="text-xs capitalize">{driver.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {driver.location}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {driver.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Live Ride Bookings
              </CardTitle>
              <CardDescription>Real-time ride requests</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {rides.map((ride) => (
                    <div key={ride.id} className="p-3 glass-card rounded-lg animate-fade-in">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{ride.passenger}</span>
                        <span className="text-green-500 font-bold">${ride.amount.toFixed(2)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          From: {ride.pickup}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          To: {ride.dropoff}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span>{ride.driver}</span>
                          <span>{ride.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LiveDashboard;
