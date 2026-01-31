import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Plus, Ticket, TrendingDown, Users, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { usePromoCodes } from "@/hooks/usePromoCodes";
import type { PromoCode, RedemptionStatus } from "@/store/slices/promo-codes/types";

const PromoCodes = () => {
  const { toast } = useToast();
  const { 
    promoCodes, 
    stats, 
    redemptions, 
    loading, 
    getPromoCodes, 
    getPromoStats, 
    getRedemptions,
    createNewPromoCode
  } = usePromoCodes();

  const [activeTab, setActiveTab] = useState("codes");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
    description: "",
    discountType: "PERCENTAGE" as "PERCENTAGE" | "FIXED",
    discountValue: 0,
    maxUsage: 0,
    expiryDate: ""
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([
      getPromoCodes(),
      getPromoStats(),
      getRedemptions()
    ]);
  };

  const promoColumns = [
    { key: "code", label: "Promo Code" },
    { 
      key: "discountType", 
      label: "Type",
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    { 
      key: "discountValue", 
      label: "Value",
      render: (value: string, row: any) => 
        row.discountType === 'PERCENTAGE' ? `${value}%` : `$${value}`
    },
    { 
      key: "currentUsage", 
      label: "Usage",
      render: (value: number, row: any) => `${value} / ${row.maxUsage}`
    },
    { 
      key: "expiryDate", 
      label: "Expires",
      render: (value: string) => new Date(value).toLocaleDateString()
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "ACTIVE" ? "default" : "secondary"}>
          {value}
        </Badge>
      ),
    },
  ];

  const redemptionColumns = [
    { key: "promoCode", label: "Code Used" },
    { key: "userEmail", label: "User" },
    { 
      key: "discountAmount", 
      label: "Discount",
      render: (value: number) => `$${value}`
    },
    { 
      key: "redeemedAt", 
      label: "Date",
      render: (value: string) => new Date(value).toLocaleDateString()
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "APPLIED" ? "default" : value === "FAILED" ? "destructive" : "secondary"}>
          {value}
        </Badge>
      ),
    },
  ];

  const handleCreate = async () => {
    try {
      await createNewPromoCode(formData);
      toast({
        title: "Created Successfully",
        description: "Promo code created successfully",
      });
      setIsCreateOpen(false);
      setFormData({
        code: "",
        description: "",
        discountType: "PERCENTAGE",
        discountValue: 0,
        maxUsage: 0,
        expiryDate: ""
      });
      loadData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create promo code",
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
              <Ticket className="w-8 h-8" />
              Promo Codes Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage promotional campaigns and track redemptions</p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="metallic-gradient">
                <Plus className="w-4 h-4 mr-2" />
                Create Promo Code
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create Promo Code</DialogTitle>
                <DialogDescription>Add a new promotional code to the system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Code</Label>
                  <Input
                    placeholder="WELCOME50"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input
                    placeholder="Welcome discount for new users"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Discount Type</Label>
                  <Select value={formData.discountType} onValueChange={(v: "PERCENTAGE" | "FIXED") => setFormData({ ...formData, discountType: v })}>
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/20">
                      <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                      <SelectItem value="FIXED">Fixed Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Discount Value</Label>
                  <Input
                    type="number"
                    placeholder="50"
                    value={formData.discountValue}
                    onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Max Uses</Label>
                  <Input
                    type="number"
                    placeholder="1000"
                    value={formData.maxUsage}
                    onChange={(e) => setFormData({ ...formData, maxUsage: Number(e.target.value) })}
                    className="glass-card border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="glass-card border-white/20"
                  />
                </div>
                <Button onClick={handleCreate} className="w-full metallic-gradient" disabled={loading}>
                  {loading ? "Creating..." : "Create Promo Code"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Promos</CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activePromos}</div>
              <p className="text-xs text-muted-foreground">{stats.expiringThisMonth} expiring this month</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Redemptions</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRedemptions}</div>
              <p className="text-xs text-muted-foreground">+{stats.redemptionGrowth}% from last month</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Discount Given</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalDiscountGiven}</div>
              <p className="text-xs text-muted-foreground">Customer savings</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeUsers}</div>
              <p className="text-xs text-muted-foreground">Using promo codes</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="codes">Promo Codes</TabsTrigger>
            <TabsTrigger value="redemptions">Redemption History</TabsTrigger>
          </TabsList>

          <TabsContent value="codes" className="space-y-4">
            <DataTable
              columns={promoColumns}
              data={promoCodes}
              searchPlaceholder="Search promo codes..."
              loading={loading}
            />
          </TabsContent>

          <TabsContent value="redemptions" className="space-y-4">
            <DataTable
              columns={redemptionColumns}
              data={redemptions}
              searchPlaceholder="Search redemptions..."
              loading={loading}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default PromoCodes;
