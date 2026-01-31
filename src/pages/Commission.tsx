import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
import { Plus, DollarSign, Calculator, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axiosInstance from "@/lib/api/axios";
import { ADMIN_ENDPOINTS } from "@/lib/api/constants";

interface CommissionRule {
  id: string;
  commissionId: string;
  serviceTypeId: string;
  type: 'PERCENTAGE' | 'FIXED';
  rate: number;
  minAmount?: number;
  maxAmount?: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}

interface CommissionStats {
  totalRules: number;
  activeRules: number;
  totalCommissionMTD: number;
  avgCommissionRate: number;
}

const Commission = () => {
  const { toast } = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [commissions, setCommissions] = useState<CommissionRule[]>([]);
  const [stats, setStats] = useState<CommissionStats | null>(null);
  const [serviceTypes, setServiceTypes] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    serviceTypeId: "",
    type: "PERCENTAGE" as 'PERCENTAGE' | 'FIXED',
    rate: "",
    minAmount: "",
    maxAmount: "",
  });
  const [calculatorData, setCalculatorData] = useState({
    rideAmount: "",
    serviceType: "",
    calculatedCommission: 0,
    driverEarnings: 0,
  });

  useEffect(() => {
    fetchCommissions();
    fetchStats();
    fetchServiceTypes();
  }, []);

  const fetchCommissions = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.COMMISSION_MASTER);
      setCommissions(response.data.data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to fetch commissions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get(`${ADMIN_ENDPOINTS.SYSTEM.COMMISSION_MASTER}/stats`);
      setStats(response.data.data);
    } catch (error: any) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const fetchServiceTypes = async () => {
    try {
      const response = await axiosInstance.get(ADMIN_ENDPOINTS.SYSTEM.SERVICE_TYPES);
      setServiceTypes(response.data.data || []);
    } catch (error: any) {
      console.error('Failed to fetch service types:', error);
    }
  };

  const columns = [
    { key: "commissionId", label: "Commission ID" },
    { 
      key: "serviceTypeId", 
      label: "Service Type",
      render: (value: string) => {
        const serviceType = serviceTypes.find(st => st.id === value);
        return serviceType?.name || value;
      }
    },
    { 
      key: "type", 
      label: "Type",
      render: (value: string) => value === 'PERCENTAGE' ? 'Percentage' : 'Fixed'
    },
    {
      key: "rate",
      label: "Rate",
      render: (value: number, row: CommissionRule) => (
        <span className="font-semibold text-primary">
          {row.type === 'PERCENTAGE' ? `${value}%` : `$${value}`}
        </span>
      ),
    },
    { 
      key: "minAmount", 
      label: "Min Amount",
      render: (value: number) => value ? `$${value}` : '-'
    },
    { 
      key: "maxAmount", 
      label: "Max Amount",
      render: (value: number) => value ? `$${value}` : '-'
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}
        `}>
          {value === 'ACTIVE' ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ];

  const handleCreateCommission = async () => {
    try {
      setIsLoading(true);
      const payload = {
        serviceTypeId: formData.serviceTypeId,
        type: formData.type.toLowerCase(),
        rate: parseFloat(formData.rate),
        minAmount: formData.minAmount ? parseFloat(formData.minAmount) : undefined,
        maxAmount: formData.maxAmount ? parseFloat(formData.maxAmount) : undefined,
      };
      
      await axiosInstance.post(ADMIN_ENDPOINTS.SYSTEM.COMMISSION_MASTER, payload);
      
      toast({
        title: "Commission Created",
        description: "New commission rule created successfully",
      });
      
      setIsCreateOpen(false);
      setFormData({ serviceTypeId: "", type: "PERCENTAGE", rate: "", minAmount: "", maxAmount: "" });
      fetchCommissions();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to create commission",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCalculate = () => {
    const amount = parseFloat(calculatorData.rideAmount);
    const commission = commissions.find(c => {
      const serviceType = serviceTypes.find(st => st.id === c.serviceTypeId);
      return serviceType?.name === calculatorData.serviceType;
    });
    
    if (commission && amount) {
      let commissionAmount = 0;
      if (commission.type === "PERCENTAGE") {
        commissionAmount = (amount * commission.rate) / 100;
      } else {
        commissionAmount = commission.rate;
      }
      
      // Apply min/max limits
      if (commission.minAmount) {
        commissionAmount = Math.max(commission.minAmount, commissionAmount);
      }
      if (commission.maxAmount) {
        commissionAmount = Math.min(commission.maxAmount, commissionAmount);
      }
      
      setCalculatorData({
        ...calculatorData,
        calculatedCommission: commissionAmount,
        driverEarnings: amount - commissionAmount,
      });
      
      toast({
        title: "Calculation Complete",
        description: "Commission has been calculated successfully",
      });
    }
  };

  const handleEdit = (commission: CommissionRule) => {
    setFormData({
      serviceTypeId: commission.serviceTypeId,
      type: commission.type,
      rate: commission.rate.toString(),
      minAmount: commission.minAmount?.toString() || "",
      maxAmount: commission.maxAmount?.toString() || "",
    });
    setIsCreateOpen(true);
  };

  const handleStatusToggle = async (commission: CommissionRule) => {
    try {
      const newStatus = commission.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await axiosInstance.patch(`${ADMIN_ENDPOINTS.SYSTEM.COMMISSION_MASTER}/${commission.id}/${newStatus}`);
      
      toast({
        title: "Status Updated",
        description: `Commission rule ${newStatus.toLowerCase()}`,
      });
      
      fetchCommissions();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to update status",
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
              <DollarSign className="w-8 h-8" />
              Commission Master
            </h1>
            <p className="text-muted-foreground mt-2">Configure commission rates for different services</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-primary/50">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculator
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/20">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Commission Calculator</DialogTitle>
                  <DialogDescription>Calculate commission based on ride amount</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Ride Amount ($)</Label>
                    <Input
                      type="number"
                      placeholder="Enter ride amount"
                      value={calculatorData.rideAmount}
                      onChange={(e) => setCalculatorData({ ...calculatorData, rideAmount: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={calculatorData.serviceType} onValueChange={(v) => setCalculatorData({ ...calculatorData, serviceType: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {serviceTypes.map((serviceType) => (
                          <SelectItem key={serviceType.id} value={serviceType.name}>
                            {serviceType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button onClick={handleCalculate} className="w-full metallic-gradient">
                    Calculate Commission
                  </Button>

                  {calculatorData.calculatedCommission > 0 && (
                    <div className="glass-card p-4 space-y-3 mt-4">
                      <h4 className="font-semibold text-lg">Calculation Results</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Ride Amount:</span>
                          <span className="font-semibold">${calculatorData.rideAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Platform Commission:</span>
                          <span className="font-semibold text-primary">${calculatorData.calculatedCommission.toFixed(2)}</span>
                        </div>
                        <div className="h-px bg-border" />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Driver Earnings:</span>
                          <span className="font-semibold text-green-400">${calculatorData.driverEarnings.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="metallic-gradient">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Commission
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/20 max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Create Commission Rule</DialogTitle>
                  <DialogDescription>Define commission structure for a service type</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={formData.serviceTypeId} onValueChange={(v) => setFormData({ ...formData, serviceTypeId: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {serviceTypes.map((serviceType) => (
                          <SelectItem key={serviceType.id} value={serviceType.id}>
                            {serviceType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Commission Type</Label>
                    <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v as 'PERCENTAGE' | 'FIXED' })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="PERCENTAGE">Percentage (%)</SelectItem>
                        <SelectItem value="FIXED">Fixed Amount ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Commission Rate</Label>
                    <Input
                      type="number"
                      placeholder={formData.type === "PERCENTAGE" ? "Enter percentage (e.g., 15)" : "Enter amount (e.g., 25)"}
                      value={formData.rate}
                      onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Minimum Amount ($)</Label>
                      <Input
                        type="number"
                        placeholder="Min commission"
                        value={formData.minAmount}
                        onChange={(e) => setFormData({ ...formData, minAmount: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Maximum Amount ($)</Label>
                      <Input
                        type="number"
                        placeholder="Max commission"
                        value={formData.maxAmount}
                        onChange={(e) => setFormData({ ...formData, maxAmount: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleCreateCommission} 
                    className="w-full metallic-gradient"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      "Create Commission Rule"
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Commission Rules</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalRules || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Active Rules</p>
            <p className="text-2xl font-bold mt-1 text-green-400">{stats?.activeRules || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Commission (MTD)</p>
            <p className="text-2xl font-bold mt-1 text-primary">${stats?.totalCommissionMTD?.toLocaleString() || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Avg Commission Rate</p>
            <p className="text-2xl font-bold mt-1 text-cyan-400">{stats?.avgCommissionRate || 0}%</p>
          </div>
        </div>

        {/* Info Card */}
        <Card className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Commission Configuration Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Percentage-based Commission</h4>
              <p className="text-muted-foreground">Commission is calculated as a percentage of the ride fare. Ideal for variable pricing models.</p>
              <p className="text-xs text-muted-foreground italic">Example: 15% commission on $100 ride = $15</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Fixed Commission</h4>
              <p className="text-muted-foreground">A flat commission amount regardless of ride fare. Best for subscription or rental services.</p>
              <p className="text-xs text-muted-foreground italic">Example: $25 commission on any rental booking</p>
            </div>
          </div>
        </Card>

        {/* Commission Table */}
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={commissions}
            searchPlaceholder="Search commission rules..."
            onEdit={handleEdit}
            onDelete={handleStatusToggle}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default Commission;
