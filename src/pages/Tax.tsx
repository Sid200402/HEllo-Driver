import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
import { Plus, FileCheck, Calculator, Edit, Trash2, Search, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useTax } from "@/hooks/useTax";
import type { TaxMaster } from "@/store/slices/tax/types";



const Tax = () => {
  const { toast } = useToast();
  const { taxes, stats, loading, getTaxes, getStats, createNewTax, updateExistingTax, updateStatus } = useTax();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [selectedTax, setSelectedTax] = useState<TaxMaster | null>(null);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    percentage: "",
    description: "",
  });
  const [calculatorData, setCalculatorData] = useState({
    baseAmount: "",
    selectedTaxes: [] as string[],
    calculatedTax: 0,
    totalAmount: 0,
  });

  useEffect(() => {
    loadTaxes();
    getStats();
  }, [activeTab, searchKeyword]);

  const loadTaxes = () => {
    const params: any = { offset: 0, limit: 50 };
    
    if (searchKeyword.trim()) {
      params.keyword = searchKeyword.trim();
    }
    
    if (activeTab !== "all") {
      params.status = [activeTab.toUpperCase()];
    }
    
    getTaxes(params);
  };

  const columns = [
    { key: "taxId", label: "Tax ID" },
    { key: "name", label: "Tax Name" },
    {
      key: "percentage",
      label: "Tax Rate",
      render: (value: number) => (
        <span className="font-semibold text-primary">{value}%</span>
      ),
    },
    { key: "description", label: "Description" },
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
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, tax: TaxMaster) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleEdit(tax)}>
              Edit
            </DropdownMenuItem>
            {tax.status === 'ACTIVE' && (
              <>
                <DropdownMenuItem onClick={() => handleStatusChange(tax, 'DEACTIVE')}>
                  Deactivate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(tax, 'DELETED')} className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </>
            )}
            {tax.status === 'DEACTIVE' && (
              <>
                <DropdownMenuItem onClick={() => handleStatusChange(tax, 'ACTIVE')}>
                  Activate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(tax, 'DELETED')} className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </>
            )}
            {tax.status === 'DELETED' && (
              <DropdownMenuItem onClick={() => handleStatusChange(tax, 'ACTIVE')}>
                Restore
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const handleCreateTax = async () => {
    try {
      const result = await createNewTax({
        name: formData.name,
        percentage: parseFloat(formData.percentage),
        description: formData.description,
      });
      toast({
        title: "Success",
        description: `Tax rule "${formData.name}" created successfully`,
      });
      setIsCreateOpen(false);
      setFormData({ name: "", percentage: "", description: "" });
      loadTaxes();
      getStats();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || "Failed to create tax rule";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleUpdateTax = async () => {
    if (!selectedTax) return;
    try {
      await updateExistingTax({
        id: selectedTax.id,
        name: formData.name,
        percentage: parseFloat(formData.percentage),
        description: formData.description,
      });
      toast({
        title: "Success",
        description: `Tax rule "${formData.name}" updated successfully`,
      });
      setIsEditOpen(false);
      setSelectedTax(null);
      setFormData({ name: "", percentage: "", description: "" });
      loadTaxes();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || "Failed to update tax rule";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleCalculate = () => {
    const amount = parseFloat(calculatorData.baseAmount);
    
    if (amount && calculatorData.selectedTaxes.length > 0) {
      let totalTax = 0;
      calculatorData.selectedTaxes.forEach(taxId => {
        const tax = taxes.find(t => t.id === taxId);
        if (tax) {
          const taxRate = tax.percentage / 100;
          totalTax += amount * taxRate;
        }
      });
      
      setCalculatorData({
        ...calculatorData,
        calculatedTax: totalTax,
        totalAmount: amount + totalTax,
      });
      
      toast({
        title: "Tax Calculated",
        description: "Tax amount has been calculated successfully",
      });
    }
  };

  const handleEdit = (tax: TaxMaster) => {
    setSelectedTax(tax);
    setFormData({
      name: tax.name,
      percentage: tax.percentage.toString(),
      description: tax.description || "",
    });
    setIsEditOpen(true);
  };

  const handleStatusChange = async (tax: TaxMaster, newStatus: 'ACTIVE' | 'DEACTIVE' | 'DELETED') => {
    try {
      await updateStatus({ id: tax.id, status: newStatus });
      const actionText = newStatus === 'DELETED' ? 'deleted' : newStatus === 'ACTIVE' ? 'activated' : 'deactivated';
      toast({
        title: "Success",
        description: `Tax rule "${tax.name}" has been ${actionText}`,
      });
      loadTaxes();
      getStats();
    } catch (error: any) {
      const errorMessage = error?.payload?.message || error?.message || "Failed to update tax status";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const toggleTaxSelection = (taxId: string) => {
    setCalculatorData(prev => ({
      ...prev,
      selectedTaxes: prev.selectedTaxes.includes(taxId)
        ? prev.selectedTaxes.filter(id => id !== taxId)
        : [...prev.selectedTaxes, taxId]
    }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <FileCheck className="w-8 h-8" />
              Tax Master
            </h1>
            <p className="text-muted-foreground mt-2">Configure tax rates and rules for different services</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-primary/50">
                  <Calculator className="w-4 h-4 mr-2" />
                  Tax Calculator
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/20">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Tax Calculator</DialogTitle>
                  <DialogDescription>Calculate applicable taxes on a transaction</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Base Amount ($)</Label>
                    <Input
                      type="number"
                      placeholder="Enter base amount"
                      value={calculatorData.baseAmount}
                      onChange={(e) => setCalculatorData({ ...calculatorData, baseAmount: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Select Applicable Taxes</Label>
                    <div className="glass-card p-4 space-y-2 max-h-[200px] overflow-y-auto">
                      {taxes.filter(t => t.status === "ACTIVE").map((tax) => (
                        <div key={tax.id} className="flex items-center justify-between p-2 hover:bg-white/5 rounded">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={calculatorData.selectedTaxes.includes(tax.id)}
                              onChange={() => toggleTaxSelection(tax.id)}
                              className="rounded"
                            />
                            <div>
                              <p className="font-medium">{tax.name}</p>
                              <p className="text-xs text-muted-foreground">{tax.description}</p>
                            </div>
                          </div>
                          <span className="font-semibold text-primary">{tax.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button onClick={handleCalculate} className="w-full metallic-gradient">
                    Calculate Tax
                  </Button>

                  {calculatorData.calculatedTax > 0 && (
                    <div className="glass-card p-4 space-y-3 mt-4">
                      <h4 className="font-semibold text-lg">Tax Breakdown</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Base Amount:</span>
                          <span className="font-semibold">${calculatorData.baseAmount}</span>
                        </div>
                        {calculatorData.selectedTaxes.map(taxId => {
                          const tax = taxes.find(t => t.id === taxId);
                          if (!tax) return null;
                          const taxAmount = (parseFloat(calculatorData.baseAmount) * tax.percentage) / 100;
                          return (
                            <div key={taxId} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{tax.name} ({tax.percentage}%):</span>
                              <span className="font-medium">${taxAmount.toFixed(2)}</span>
                            </div>
                          );
                        })}
                        <div className="h-px bg-border" />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Tax:</span>
                          <span className="font-semibold text-primary">${calculatorData.calculatedTax.toFixed(2)}</span>
                        </div>
                        <div className="h-px bg-border" />
                        <div className="flex justify-between text-lg">
                          <span className="font-semibold">Final Amount:</span>
                          <span className="font-bold text-green-400">${calculatorData.totalAmount.toFixed(2)}</span>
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
                  Add Tax
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/20 max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Create Tax Rule</DialogTitle>
                  <DialogDescription>Define a new tax configuration</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Tax Name</Label>
                      <Input
                        placeholder="e.g., GST, VAT"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="glass-card border-white/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Tax Rate (%)</Label>
                    <Input
                      type="number"
                      placeholder="Enter percentage (e.g., 18)"
                      value={formData.percentage}
                      onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Tax description (optional)"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>



                  <Button onClick={handleCreateTax} className="w-full metallic-gradient" disabled={loading}>
                    {loading ? "Creating..." : "Create Tax Rule"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Tax Rules</p>
            <p className="text-2xl font-bold mt-1">{stats?.totalTaxRules || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Active Rules</p>
            <p className="text-2xl font-bold mt-1 text-green-400">{stats?.activeRules || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Tax Collected (MTD)</p>
            <p className="text-2xl font-bold mt-1 text-primary">${stats?.totalTaxCollectedMTD || 0}</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Avg Tax Rate</p>
            <p className="text-2xl font-bold mt-1 text-cyan-400">{Math.round(stats?.avgTaxRate || 0)}%</p>
          </div>
        </div>

        {/* Info Card */}
        <Card className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Tax Configuration Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Service-Specific Taxes</h4>
              <p className="text-muted-foreground">Apply different tax rates to specific service types (rides, rentals, deliveries).</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Regional Compliance</h4>
              <p className="text-muted-foreground">Configure taxes based on geographical regions to comply with local regulations.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Multiple Tax Layers</h4>
              <p className="text-muted-foreground">Apply multiple taxes simultaneously (e.g., GST + Service Tax) on a single transaction.</p>
            </div>
          </div>
        </Card>

        {/* Tax Management */}
        <Card className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Tax Rules Management</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search tax rules..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="pl-10 w-64 glass-card border-white/20"
                />
              </div>
            </div>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 glass-card">
              <TabsTrigger value="all" className="data-[state=active]:bg-primary/20">
                All ({stats?.totalTaxRules || 0})
              </TabsTrigger>
              <TabsTrigger value="active" className="data-[state=active]:bg-green-500/20">
                Active ({stats?.activeRules || 0})
              </TabsTrigger>
              <TabsTrigger value="deactive" className="data-[state=active]:bg-gray-500/20">
                Deactive ({stats?.deactiveRules || 0})
              </TabsTrigger>
              <TabsTrigger value="pending" className="data-[state=active]:bg-yellow-500/20">
                Pending ({stats?.pendingRules || 0})
              </TabsTrigger>
              <TabsTrigger value="deleted" className="data-[state=active]:bg-red-500/20">
                Deleted ({stats?.deletedRules || 0})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-6">
              <DataTable
                columns={columns}
                data={taxes}
                searchPlaceholder="Search tax rules..."
                loading={loading}
              />
            </TabsContent>
            
            <TabsContent value="active" className="mt-6">
              <DataTable
                columns={columns}
                data={taxes.filter(t => t.status === 'ACTIVE')}
                searchPlaceholder="Search active tax rules..."
                loading={loading}
              />
            </TabsContent>
            
            <TabsContent value="deactive" className="mt-6">
              <DataTable
                columns={columns}
                data={taxes.filter(t => t.status === 'DEACTIVE')}
                searchPlaceholder="Search deactive tax rules..."
                loading={loading}
              />
            </TabsContent>
            
            <TabsContent value="pending" className="mt-6">
              <DataTable
                columns={columns}
                data={taxes.filter(t => t.status === 'PENDING')}
                searchPlaceholder="Search pending tax rules..."
                loading={loading}
              />
            </TabsContent>
            
            <TabsContent value="deleted" className="mt-6">
              <DataTable
                columns={columns}
                data={taxes.filter(t => t.status === 'DELETED')}
                searchPlaceholder="Search deleted tax rules..."
                loading={loading}
              />
            </TabsContent>
          </Tabs>
        </Card>

        {/* Edit Tax Dialog */}
        <Dialog open={isEditOpen} onOpenChange={() => {
          setIsEditOpen(false);
          setSelectedTax(null);
          setFormData({ name: "", percentage: "", description: "" });
        }}>
          <DialogContent className="glass-card border-white/20 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Edit Tax Rule</DialogTitle>
              <DialogDescription>Update tax configuration</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Tax Name</Label>
                <Input
                  placeholder="e.g., GST, VAT"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>

              <div className="space-y-2">
                <Label>Tax Rate (%)</Label>
                <Input
                  type="number"
                  placeholder="Enter percentage (e.g., 18)"
                  value={formData.percentage}
                  onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  placeholder="Tax description (optional)"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="glass-card border-white/20"
                />
              </div>

              <Button onClick={handleUpdateTax} className="w-full metallic-gradient" disabled={loading}>
                {loading ? "Updating..." : "Update Tax Rule"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Tax;
