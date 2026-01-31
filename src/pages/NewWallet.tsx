import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { EnhancedDataTable } from "@/components/EnhancedDataTable";
import { WalletDetailDialog } from "@/components/WalletDetailDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Wallet as WalletIcon, Plus, DollarSign, TrendingUp, Percent, Search, Calendar } from "lucide-react";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { usePromoCodes } from "@/hooks/usePromoCodes";
import { useWallet } from "@/hooks/useWallet";

const Wallet = () => {
  const { toast } = useToast();
  const { 
    promoCodes, 
    stats: promoStats, 
    redemptions, 
    loading: promoLoading, 
    getPromoCodes, 
    getPromoStats, 
    getRedemptions,
    createNewPromoCode
  } = usePromoCodes();
  
  const {
    walletStats,
    walletBalances,
    walletTransactions,
    loading: walletLoading,
    getWalletStats,
    getWalletBalances,
    getWalletTransactions,
    rechargeWallet
  } = useWallet();
  
  const [isRechargeOpen, setIsRechargeOpen] = useState(false);
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<any>(null);
  const [searchName, setSearchName] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [promoFormData, setPromoFormData] = useState({
    code: "",
    description: "",
    discountType: "PERCENTAGE" as "PERCENTAGE" | "FIXED",
    discountValue: 0,
    maxUsage: 0,
    expiryDate: ""
  });

  const mockTransactions = [
    { id: 1, user: "John Doe", type: "Recharge", amount: "$50.00", method: "Credit Card", status: "Completed", date: "2025-01-08 10:30 AM", balance: "$125.50" },
    { id: 2, user: "Jane Smith", type: "Ride Payment", amount: "-$12.50", method: "Wallet", status: "Completed", date: "2025-01-08 10:15 AM", balance: "$87.50" },
    { id: 3, user: "Mike Johnson", type: "Refund", amount: "$8.00", method: "Wallet", status: "Completed", date: "2025-01-08 09:45 AM", balance: "$58.00" },
    { id: 4, user: "Sarah Wilson", type: "Promo Credit", amount: "$10.00", method: "Promo", status: "Completed", date: "2025-01-08 09:30 AM", balance: "$35.00" },
  ];

  const mockPromos = [
    { id: 1, code: "WELCOME50", type: "Percentage", value: "50%", minAmount: "$20", maxDiscount: "$10", uses: 234, maxUses: 500, status: "Active", expires: "2025-02-01" },
    { id: 2, code: "FLAT15", type: "Fixed", value: "$15", minAmount: "$30", maxDiscount: "-", uses: 156, maxUses: 300, status: "Active", expires: "2025-01-31" },
    { id: 3, code: "NEWYEAR25", type: "Percentage", value: "25%", minAmount: "$25", maxDiscount: "$20", uses: 489, maxUses: 500, status: "Active", expires: "2025-01-15" },
    { id: 4, code: "EXPIRED10", type: "Fixed", value: "$10", minAmount: "$15", maxDiscount: "-", uses: 245, maxUses: 500, status: "Expired", expires: "2025-01-05" },
  ];

  const mockUserBalances = [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 234-567-8901", balance: "$125.50", totalTransactions: 45, status: "Active", lastTransaction: "2 hours ago", userType: "Rider", joinDate: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "+1 234-567-8902", balance: "$87.50", totalTransactions: 32, status: "Active", lastTransaction: "5 hours ago", userType: "Rider", joinDate: "2024-02-20" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "+1 234-567-8903", balance: "$58.00", totalTransactions: 28, status: "Active", lastTransaction: "1 day ago", userType: "Rider", joinDate: "2024-03-10" },
    { id: 4, name: "Sarah Wilson", email: "sarah@example.com", phone: "+1 234-567-8904", balance: "$235.00", totalTransactions: 67, status: "Active", lastTransaction: "3 hours ago", userType: "Rider", joinDate: "2024-01-05" },
    { id: 5, name: "Tom Anderson", email: "tom@example.com", phone: "+1 234-567-8905", balance: "$450.75", totalTransactions: 89, status: "Active", lastTransaction: "30 mins ago", userType: "Driver", joinDate: "2023-12-01" },
  ];

  useEffect(() => {
    getPromoCodes();
    getPromoStats();
    getRedemptions();
    getWalletStats();
    getWalletBalances({ limit: 50 });
    getWalletTransactions({ limit: 50 });
  }, []);

  const handleRecharge = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsRechargeOpen(false);
      toast({
        title: "Recharge Successful",
        description: "Wallet has been recharged successfully.",
      });
    }, 2000);
  };

  const handleCreatePromo = async () => {
    try {
      await createNewPromoCode(promoFormData);
      toast({
        title: "Promo Code Created",
        description: "New promo code has been created successfully.",
      });
      setIsPromoOpen(false);
      setPromoFormData({
        code: "",
        description: "",
        discountType: "PERCENTAGE",
        discountValue: 0,
        maxUsage: 0,
        expiryDate: ""
      });
      getPromoCodes();
      getPromoStats();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create promo code",
        variant: "destructive",
      });
    }
  };

  const handleViewWallet = (row: any) => {
    setSelectedWallet(row);
    setIsDetailOpen(true);
  };

  const handleEditWallet = (row: any) => {
    toast({ 
      title: "Edit Wallet", 
      description: `Editing wallet for ${row.name}` 
    });
  };

  const filteredBalances = mockUserBalances.filter(user => {
    const matchName = !searchName || user.name.toLowerCase().includes(searchName.toLowerCase());
    const matchPhone = !searchPhone || user.phone.includes(searchPhone);
    const matchEmail = !searchEmail || user.email.toLowerCase().includes(searchEmail.toLowerCase());
    return matchName && matchPhone && matchEmail;
  });

  const transactionColumns = [
    { 
      key: "accountId", 
      label: "Account ID",
      render: (row: any) => row.accountId?.substring(0, 8) + '...'
    },
    { 
      key: "type", 
      label: "Type",
      render: (row: any) => <Badge variant="outline">{row.type}</Badge>
    },
    { 
      key: "amount", 
      label: "Amount",
      render: (row: any) => (
        <span className={row.type === 'DEDUCTION' ? "text-red-500 font-medium" : "text-green-500 font-medium"}>
          {row.type === 'DEDUCTION' ? '-' : '+'}${row.amount?.toLocaleString() || '0'}
        </span>
      )
    },
    { 
      key: "balanceBefore", 
      label: "Balance Before",
      render: (row: any) => `$${row.balanceBefore?.toLocaleString() || '0'}`
    },
    { 
      key: "balanceAfter", 
      label: "Balance After",
      render: (row: any) => `$${row.balanceAfter?.toLocaleString() || '0'}`
    },
    { 
      key: "paymentMethod", 
      label: "Payment Method",
      render: (row: any) => row.paymentMethod || 'N/A'
    },
    { key: "description", label: "Description" },
    { 
      key: "transactionDate", 
      label: "Date",
      render: (row: any) => new Date(row.transactionDate).toLocaleDateString()
    },
  ];

  const promoColumns = [
    { 
      key: "code", 
      label: "Promo Code",
      render: (row: any) => <span className="font-mono font-bold">{row.code}</span>
    },
    { 
      key: "discountType", 
      label: "Type",
      render: (row: any) => <Badge variant="outline">{row.discountType}</Badge>
    },
    { 
      key: "discountValue", 
      label: "Value",
      render: (row: any) => 
        row.discountType === 'PERCENTAGE' ? `${row.discountValue}%` : `$${row.discountValue}`
    },
    { 
      key: "currentUsage", 
      label: "Usage",
      render: (row: any) => <span>{row.currentUsage} / {row.maxUsage}</span>
    },
    { 
      key: "expiryDate", 
      label: "Expires",
      render: (row: any) => new Date(row.expiryDate).toLocaleDateString()
    },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => (
        <Badge variant={row.status === "ACTIVE" ? "default" : "secondary"}>
          {row.status}
        </Badge>
      )
    },
  ];

  const balanceColumns = [
    { 
      key: "name", 
      label: "Name",
      render: (row: any) => `${row.account?.firstName || ''} ${row.account?.lastName || ''}`.trim()
    },
    { 
      key: "email", 
      label: "Email",
      render: (row: any) => row.account?.email || 'N/A'
    },
    { 
      key: "phone", 
      label: "Phone",
      render: (row: any) => row.account?.phoneNumber || 'N/A'
    },
    { 
      key: "balance", 
      label: "Balance",
      render: (row: any) => <span className="font-semibold text-green-500">${row.balance?.toLocaleString() || '0'}</span>
    },
    { 
      key: "totalRecharged", 
      label: "Total Recharged",
      render: (row: any) => `$${row.totalRecharged?.toLocaleString() || '0'}`
    },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => <Badge variant="default">{row.status}</Badge>
    },
    { 
      key: "lastRechargeDate", 
      label: "Last Recharge",
      render: (row: any) => row.lastRechargeDate ? new Date(row.lastRechargeDate).toLocaleDateString() : 'Never'
    },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Processing..." />
      <WalletDetailDialog 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        data={selectedWallet} 
      />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold metallic-text">Wallet Management</h1>
            <p className="text-muted-foreground">Manage wallet recharges, transactions, and promo codes</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isPromoOpen} onOpenChange={setIsPromoOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Percent className="w-4 h-4" />
                  Create Promo
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Promo Code</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Promo Code</Label>
                    <Input 
                      placeholder="e.g., WELCOME50" 
                      className="font-mono" 
                      value={promoFormData.code}
                      onChange={(e) => setPromoFormData({ ...promoFormData, code: e.target.value.toUpperCase() })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input 
                      placeholder="Welcome discount for new users" 
                      value={promoFormData.description}
                      onChange={(e) => setPromoFormData({ ...promoFormData, description: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Discount Type</Label>
                      <Select value={promoFormData.discountType} onValueChange={(v: "PERCENTAGE" | "FIXED") => setPromoFormData({ ...promoFormData, discountType: v })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                          <SelectItem value="FIXED">Fixed Amount</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Discount Value</Label>
                      <Input 
                        placeholder="e.g., 50 or 15" 
                        type="number" 
                        value={promoFormData.discountValue}
                        onChange={(e) => setPromoFormData({ ...promoFormData, discountValue: Number(e.target.value) })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Max Uses</Label>
                      <Input 
                        type="number" 
                        placeholder="500" 
                        value={promoFormData.maxUsage}
                        onChange={(e) => setPromoFormData({ ...promoFormData, maxUsage: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input 
                        type="date" 
                        value={promoFormData.expiryDate}
                        onChange={(e) => setPromoFormData({ ...promoFormData, expiryDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsPromoOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreatePromo}>Create Promo Code</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={isRechargeOpen} onOpenChange={setIsRechargeOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Manual Recharge
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Manual Wallet Recharge</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>User Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select user type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="user">Rider</SelectItem>
                        <SelectItem value="driver">Driver</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Select User</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Search and select user" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">John Doe - john@example.com</SelectItem>
                        <SelectItem value="2">Jane Smith - jane@example.com</SelectItem>
                        <SelectItem value="3">Mike Johnson - mike@example.com</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Recharge Amount ($)</Label>
                    <Input type="number" placeholder="50.00" step="0.01" />
                  </div>

                  <div className="space-y-2">
                    <Label>Payment Method</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="bank">Bank Transfer</SelectItem>
                        <SelectItem value="card">Credit/Debit Card</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Transaction Notes (Optional)</Label>
                    <Input placeholder="Enter any notes about this transaction" />
                  </div>

                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="pt-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Current Balance:</span>
                          <span className="font-medium">$75.50</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Recharge Amount:</span>
                          <span className="font-medium text-green-500">+$50.00</span>
                        </div>
                        <div className="h-px bg-border my-2" />
                        <div className="flex justify-between">
                          <span className="font-semibold">New Balance:</span>
                          <span className="font-bold text-lg">$125.50</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsRechargeOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleRecharge}>Process Recharge</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <WalletIcon className="w-4 h-4" />
                Total Wallet Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${walletStats?.totalWalletBalance?.toLocaleString() || '0'}</div>
              <p className="text-xs text-muted-foreground">All users combined</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Today's Recharges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">${walletStats?.todayRecharges?.amount?.toLocaleString() || '0'}</div>
              <p className="text-xs text-muted-foreground">{walletStats?.todayRecharges?.count || 0} transactions</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Active Promos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">3</div>
              <p className="text-xs text-muted-foreground">879 uses today</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Percent className="w-4 h-4" />
                Promo Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$8,450</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="balances">
          <TabsList className="glass-card">
            <TabsTrigger value="balances">User Balances</TabsTrigger>
            <TabsTrigger value="transactions">Transaction History</TabsTrigger>
            <TabsTrigger value="promos">Promo Codes</TabsTrigger>
          </TabsList>

          <TabsContent value="balances">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>User Wallet Balances</CardTitle>
                <CardDescription>Search and manage user wallet balances</CardDescription>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search by name" 
                      value={searchName}
                      onChange={(e) => setSearchName(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search by phone" 
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search by email" 
                      value={searchEmail}
                      onChange={(e) => setSearchEmail(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="date" 
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <EnhancedDataTable
                  columns={balanceColumns}
                  data={walletBalances}
                  onView={handleViewWallet}
                  onEdit={handleEditWallet}
                  loading={walletLoading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>View all wallet recharges, payments, and refunds</CardDescription>
              </CardHeader>
              <CardContent>
                <EnhancedDataTable
                  columns={transactionColumns}
                  data={walletTransactions}
                  onView={(row) => toast({ title: "View Transaction", description: `Viewing transaction #${row.id}` })}
                  loading={walletLoading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="promos">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="w-5 h-5" />
                  Promo Code Management
                </CardTitle>
                <CardDescription>Create and manage promotional discount codes</CardDescription>
              </CardHeader>
              <CardContent>
                <EnhancedDataTable
                  columns={promoColumns}
                  data={promoCodes || []}
                  onEdit={(row) => toast({ title: "Edit Promo", description: `Editing ${row.code}` })}
                  onDelete={(row) => toast({ title: "Delete Promo", description: `Deleted ${row.code}` })}
                  onView={(row) => toast({ title: "View Details", description: `Viewing ${row.code} usage` })}
                  loading={promoLoading}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Wallet;