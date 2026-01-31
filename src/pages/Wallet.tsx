import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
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
import { Wallet as WalletIcon, Plus, DollarSign, TrendingUp, Percent } from "lucide-react";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const Wallet = () => {
  const { toast } = useToast();
  const [isRechargeOpen, setIsRechargeOpen] = useState(false);
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

  const handleCreatePromo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsPromoOpen(false);
      toast({
        title: "Promo Code Created",
        description: "New promo code has been created successfully.",
      });
    }, 2000);
  };

  const transactionColumns = [
    { key: "user", label: "User" },
    { 
      key: "type", 
      label: "Type",
      render: (row: any) => <Badge variant="outline">{row.type}</Badge>
    },
    { 
      key: "amount", 
      label: "Amount",
      render: (row: any) => (
        <span className={row.amount.startsWith("-") ? "text-red-500 font-medium" : "text-green-500 font-medium"}>
          {row.amount}
        </span>
      )
    },
    { key: "method", label: "Method" },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => (
        <Badge variant={row.status === "Completed" ? "default" : "secondary"}>
          {row.status}
        </Badge>
      )
    },
    { key: "date", label: "Date & Time" },
    { key: "balance", label: "Balance After" },
  ];

  const promoColumns = [
    { 
      key: "code", 
      label: "Promo Code",
      render: (row: any) => <span className="font-mono font-bold">{row.code}</span>
    },
    { 
      key: "type", 
      label: "Type",
      render: (row: any) => <Badge variant="outline">{row.type}</Badge>
    },
    { key: "value", label: "Value" },
    { key: "minAmount", label: "Min Amount" },
    { key: "maxDiscount", label: "Max Discount" },
    { 
      key: "uses", 
      label: "Usage",
      render: (row: any) => <span>{row.uses} / {row.maxUses}</span>
    },
    { 
      key: "status", 
      label: "Status",
      render: (row: any) => (
        <Badge variant={row.status === "Active" ? "default" : "secondary"}>
          {row.status}
        </Badge>
      )
    },
    { key: "expires", label: "Expires" },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Processing..." />
      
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
                    <Input placeholder="e.g., WELCOME50" className="font-mono" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Discount Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Percentage</SelectItem>
                          <SelectItem value="fixed">Fixed Amount</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Discount Value</Label>
                      <Input placeholder="e.g., 50 or 15" type="number" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Minimum Amount ($)</Label>
                      <Input type="number" placeholder="20" />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Discount ($)</Label>
                      <Input type="number" placeholder="10" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Max Uses</Label>
                      <Input type="number" placeholder="500" />
                    </div>
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input type="date" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Target Audience</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="new">New Users Only</SelectItem>
                        <SelectItem value="inactive">Inactive Users</SelectItem>
                        <SelectItem value="city">Specific City</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Active Status</Label>
                    <Switch defaultChecked />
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
              <div className="text-2xl font-bold">$1,245,380</div>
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
              <div className="text-2xl font-bold text-green-500">$45,230</div>
              <p className="text-xs text-muted-foreground">234 transactions</p>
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

        <Tabs defaultValue="transactions">
          <TabsList className="glass-card">
            <TabsTrigger value="transactions">Transaction History</TabsTrigger>
            <TabsTrigger value="promos">Promo Codes</TabsTrigger>
            <TabsTrigger value="balances">User Balances</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>View all wallet recharges, payments, and refunds</CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={transactionColumns}
                  data={mockTransactions}
                  onView={(row) => toast({ title: "View Transaction", description: `Viewing transaction #${row.id}` })}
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
                <DataTable
                  columns={promoColumns}
                  data={mockPromos}
                  onEdit={(row) => toast({ title: "Edit Promo", description: `Editing ${row.code}` })}
                  onDelete={(row) => toast({ title: "Delete Promo", description: `Deleted ${row.code}` })}
                  onView={(row) => toast({ title: "View Details", description: `Viewing ${row.code} usage` })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="balances">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Top User Balances</CardTitle>
                  <CardDescription>Users with highest wallet balance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">User #{i}</p>
                        <p className="text-sm text-muted-foreground">user{i}@example.com</p>
                      </div>
                      <span className="font-bold text-lg">${(1000 - i * 150).toFixed(2)}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Top Driver Balances</CardTitle>
                  <CardDescription>Drivers with highest wallet balance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">Driver #{i}</p>
                        <p className="text-sm text-muted-foreground">driver{i}@example.com</p>
                      </div>
                      <span className="font-bold text-lg">${(2000 - i * 200).toFixed(2)}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Wallet;
