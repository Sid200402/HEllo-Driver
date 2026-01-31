import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users, Car, TrendingUp, Wallet, Clock, CheckCircle,
  XCircle, AlertCircle, DollarSign, Activity, Download, UserPlus, ArrowUpRight
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, FunnelChart, Funnel, LabelList } from "recharts";
import { toast } from "sonner";

const statsCards = [
  { title: "Total Users", value: "12,458", change: "+12.5%", icon: Users, color: "text-blue-400" },
  { title: "Active Drivers", value: "3,245", change: "+8.2%", icon: Car, color: "text-green-400" },
  { title: "Total Rides", value: "45,678", change: "+15.3%", icon: TrendingUp, color: "text-purple-400" },
  { title: "Revenue", value: "$124,567", change: "+22.1%", icon: DollarSign, color: "text-yellow-400" },
  { title: "Pending Rides", value: "145", change: "-5.2%", icon: Clock, color: "text-orange-400" },
  { title: "Completed Today", value: "892", change: "+18.4%", icon: CheckCircle, color: "text-emerald-400" },
  { title: "Cancelled", value: "23", change: "-12.8%", icon: XCircle, color: "text-red-400" },
  { title: "Wallet Balance", value: "$45,234", change: "+9.7%", icon: Wallet, color: "text-cyan-400" },
];

const revenueData = [
  { month: "Jan", revenue: 42000, rides: 3400 },
  { month: "Feb", revenue: 45000, rides: 3650 },
  { month: "Mar", revenue: 48000, rides: 3900 },
  { month: "Apr", revenue: 52000, rides: 4200 },
  { month: "May", revenue: 58000, rides: 4650 },
  { month: "Jun", revenue: 65000, rides: 5200 },
];

const serviceData = [
  { name: "Economy", value: 45, color: "#3b82f6" },
  { name: "Premium", value: 30, color: "#8b5cf6" },
  { name: "SUV", value: 15, color: "#06b6d4" },
  { name: "Rental", value: 10, color: "#f59e0b" },
];

const recentRides = [
  { id: "RD-2145", user: "John Doe", driver: "Mike Smith", amount: "$45.50", status: "Completed" },
  { id: "RD-2146", user: "Jane Cooper", driver: "Sarah Wilson", amount: "$32.20", status: "Ongoing" },
  { id: "RD-2147", user: "Robert Fox", driver: "Tom Brown", amount: "$28.90", status: "Pending" },
  { id: "RD-2148", user: "Emily Clark", driver: "David Lee", amount: "$52.75", status: "Completed" },
  { id: "RD-2149", user: "Michael Scott", driver: "Jim Halpert", amount: "$41.30", status: "Cancelled" },
];

const userAcquisitionData = [
  { name: "Visitors", value: 10000, fill: "#3b82f6" },
  { name: "Sign Ups", value: 5000, fill: "#8b5cf6" },
  { name: "Verified", value: 3500, fill: "#06b6d4" },
  { name: "Active Users", value: 2000, fill: "#10b981" },
];

const driverPerformanceData = [
  { name: "Mike Smith", rides: 145, rating: 4.9, earnings: 4250 },
  { name: "Sarah Wilson", rides: 132, rating: 4.8, earnings: 3980 },
  { name: "Tom Brown", rides: 128, rating: 4.7, earnings: 3750 },
  { name: "David Lee", rides: 118, rating: 4.6, earnings: 3420 },
  { name: "Emma Davis", rides: 95, rating: 4.8, earnings: 2890 },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Real-time metrics and comprehensive reports</p>
          </div>
          <Button 
            onClick={() => toast.success("Exporting dashboard report...")}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((stat, index) => (
            <Card key={index} className="glass-card p-6 shine-effect hover:border-primary/50 transition-all">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-secondary/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Revenue & Rides Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="rides" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Service Distribution */}
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Service Type Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* User Acquisition Funnel & Driver Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Acquisition Funnel */}
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              User Acquisition Funnel
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <FunnelChart>
                <Tooltip />
                <Funnel
                  dataKey="value"
                  data={userAcquisitionData}
                  isAnimationActive
                >
                  <LabelList position="right" fill="#fff" stroke="none" dataKey="name" />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="glass-card p-3 rounded-lg">
                <p className="text-muted-foreground">Conversion Rate</p>
                <p className="text-xl font-bold text-green-400">20%</p>
              </div>
              <div className="glass-card p-3 rounded-lg">
                <p className="text-muted-foreground">Active Rate</p>
                <p className="text-xl font-bold text-blue-400">40%</p>
              </div>
            </div>
          </Card>

          {/* Top Driver Performance */}
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Car className="w-5 h-5 text-primary" />
              Top Driver Performance
            </h3>
            <div className="space-y-3">
              {driverPerformanceData.map((driver, index) => (
                <div key={index} className="flex items-center justify-between p-3 glass-card rounded-lg hover:border-primary/50 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{driver.name}</p>
                      <p className="text-xs text-muted-foreground">⭐ {driver.rating}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${driver.earnings}</p>
                    <p className="text-xs text-muted-foreground">{driver.rides} rides</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Rides Table */}
        <Card className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Recent Rides
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Ride ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">User</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Driver</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRides.map((ride) => (
                  <tr key={ride.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono text-sm">{ride.id}</td>
                    <td className="py-3 px-4">{ride.user}</td>
                    <td className="py-3 px-4">{ride.driver}</td>
                    <td className="py-3 px-4 font-semibold">{ride.amount}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium
                        ${ride.status === 'Completed' ? 'bg-green-500/20 text-green-400' : ''}
                        ${ride.status === 'Ongoing' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${ride.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                        ${ride.status === 'Cancelled' ? 'bg-red-500/20 text-red-400' : ''}
                      `}>
                        {ride.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
