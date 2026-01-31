import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/DataTable";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CreditCard, DollarSign, CheckCircle, XCircle, Clock, Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePayment } from "@/hooks/usePayment";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { PaymentGatewayProvider } from "@/store/slices/payment/types";

const PaymentGateway = () => {
  const { toast } = useToast();
  const { formatCurrencyValue, getGlobalParameters, parameters } = useGlobalParameters();
  const { 
    gateways, 
    payments, 
    stats, 
    settings, 
    loading, 
    getGateways, 
    getPayments, 
    getStats, 
    getSettings,
    createNewGateway,
    updateGatewayConfig,
    updateGatewayMode,
    updateGatewayStatus,
    createSettings,
    updateSettings,
    deleteSettings
  } = usePayment();
  
  const [selectedGateway, setSelectedGateway] = useState<any>(null);
  const [apiKeys, setApiKeys] = useState({ publicKey: '', secretKey: '', currency: '' });
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);
  const [isAddGatewayOpen, setIsAddGatewayOpen] = useState(false);
  const [editingSettings, setEditingSettings] = useState<any>(null);
  const [gatewayForm, setGatewayForm] = useState({
    provider: '' as PaymentGatewayProvider,
    currency: 'USD',
    testPublicKey: '',
    testSecretKey: '',
    livePublicKey: '',
    liveSecretKey: '',
    merchantId: '',
    apiEndpoint: ''
  });
  const [settingsForm, setSettingsForm] = useState({
    gatewayName: '' as PaymentGatewayProvider,
    minAmount: 0,
    maxAmount: 0,
    globalPaymentLimit: 0,
    enableAutoRefunds: false,
    sendEmailNotifications: false,
    enableWebhookEvents: false,
    webhookUrl: ''
  });
  const [filters, setFilters] = useState({
    search: '',
    paymentType: 'all',
    paymentMethod: 'all',
    paymentStatus: 'all',
    gatewayName: 'all'
  });

  useEffect(() => {
    if (!parameters) {
      getGlobalParameters();
    }
    getGateways();
    getPayments({ offset: 0, limit: 10, ...filters });
    getStats();
    getSettings();
  }, [filters]);

  useEffect(() => {
    if (gateways.length > 0 && !selectedGateway) {
      setSelectedGateway(gateways[0]);
    }
  }, [gateways, selectedGateway]);

  useEffect(() => {
    if (selectedGateway) {
      setApiKeys({
        publicKey: selectedGateway.isTestMode ? (selectedGateway.testPublicKey || '') : (selectedGateway.livePublicKey || ''),
        secretKey: selectedGateway.isTestMode ? (selectedGateway.testSecretKey || '') : (selectedGateway.liveSecretKey || ''),
        currency: selectedGateway.currency || 'USD'
      });
    }
  }, [selectedGateway]);

  const handleAddGateway = async () => {
    try {
      await createNewGateway(gatewayForm);
      toast({
        title: "Success",
        description: "Payment gateway added successfully",
      });
      setIsAddGatewayOpen(false);
      setGatewayForm({
        provider: '' as PaymentGatewayProvider,
        currency: 'USD',
        testPublicKey: '',
        testSecretKey: '',
        livePublicKey: '',
        liveSecretKey: '',
        merchantId: '',
        apiEndpoint: ''
      });
      getGateways();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add payment gateway",
        variant: "destructive",
      });
    }
  };

  const handleToggleMode = async (provider: string) => {
    try {
      const gateway = gateways.find(g => g.provider === provider);
      const newMode = !gateway?.isTestMode;
      await updateGatewayMode(provider, newMode);
      toast({
        title: "Success",
        description: `Switched to ${newMode ? 'Test' : 'Live'} mode`,
      });
      getGateways();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to switch mode",
        variant: "destructive",
      });
    }
  };

  const handleToggleProvider = async (provider: string) => {
    try {
      const gateway = gateways.find(g => g.provider === provider);
      const newStatus = gateway?.status === 'ACTIVE' ? 'DEACTIVE' : 'ACTIVE';
      await updateGatewayStatus(provider, newStatus);
      toast({
        title: "Success",
        description: "Gateway status updated successfully",
      });
      getGateways();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update gateway status",
        variant: "destructive",
      });
    }
  };

  const handleSaveKeys = async () => {
    if (!selectedGateway) return;
    
    try {
      const config = {
        publicKey: apiKeys.publicKey,
        secretKey: apiKeys.secretKey,
        currency: apiKeys.currency
      };
      
      await updateGatewayConfig(selectedGateway.provider, config, selectedGateway.isTestMode);
      toast({
        title: "Success",
        description: `${selectedGateway.isTestMode ? 'Test' : 'Live'} API keys saved successfully`,
      });
      getGateways();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save API keys",
        variant: "destructive",
      });
    }
  };

  const handleSaveSettings = async () => {
    try {
      if (editingSettings) {
        await updateSettings(editingSettings.id, settingsForm);
        toast({ title: "Success", description: "Payment settings updated successfully" });
      } else {
        await createSettings(settingsForm);
        toast({ title: "Success", description: "Payment settings created successfully" });
      }
      setIsSettingsDialogOpen(false);
      setEditingSettings(null);
      getSettings();
    } catch (error) {
      toast({ title: "Error", description: "Failed to save payment settings", variant: "destructive" });
    }
  };

  const handleEditSettings = (setting: any) => {
    setEditingSettings(setting);
    setSettingsForm({
      gatewayName: setting.gatewayName,
      minAmount: setting.minAmount,
      maxAmount: setting.maxAmount,
      globalPaymentLimit: setting.globalPaymentLimit,
      enableAutoRefunds: setting.enableAutoRefunds,
      sendEmailNotifications: setting.sendEmailNotifications,
      enableWebhookEvents: setting.enableWebhookEvents,
      webhookUrl: setting.webhookUrl || ''
    });
    setIsSettingsDialogOpen(true);
  };

  const handleDeleteSettings = async (id: string) => {
    try {
      await deleteSettings(id);
      toast({ title: "Success", description: "Payment settings deleted successfully" });
      getSettings();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete payment settings", variant: "destructive" });
    }
  };

  const settingsColumns = [
    { key: "gatewayName", label: "Gateway", render: (value: string) => value || "Global" },
    { key: "minAmount", label: "Min Amount", render: (value: string) => formatCurrencyValue(parseFloat(value)) },
    { key: "maxAmount", label: "Max Amount", render: (value: string) => formatCurrencyValue(parseFloat(value)) },
    { key: "globalPaymentLimit", label: "Global Limit", render: (value: string) => formatCurrencyValue(parseFloat(value)) },
    { 
      key: "enableAutoRefunds", 
      label: "Auto Refunds", 
      render: (value: boolean) => <Badge variant={value ? "default" : "outline"}>{value ? "Enabled" : "Disabled"}</Badge>
    },
    { 
      key: "sendEmailNotifications", 
      label: "Email Notifications", 
      render: (value: boolean) => <Badge variant={value ? "default" : "outline"}>{value ? "Enabled" : "Disabled"}</Badge>
    },
    { 
      key: "enableWebhookEvents", 
      label: "Webhook Events", 
      render: (value: boolean) => <Badge variant={value ? "default" : "outline"}>{value ? "Enabled" : "Disabled"}</Badge>
    }
  ];

  const transactionColumns = [
    { key: "transactionId", label: "Transaction ID" },
    { 
      key: "createdAt", 
      label: "Date & Time",
      render: (value: string) => new Date(value).toLocaleString()
    },
    { key: "accountId", label: "Account ID" },
    { 
      key: "amount", 
      label: "Amount",
      render: (value: number) => formatCurrencyValue(value)
    },
    { key: "gatewayName", label: "Gateway" },
    { key: "paymentMethod", label: "Method" },
    { 
      key: "paymentStatus", 
      label: "Status",
      render: (value: string) => (
        <Badge className={
          value === "SUCCESS" ? "bg-green-500/20 text-green-400" :
          value === "FAILED" ? "bg-red-500/20 text-red-400" :
          "bg-yellow-500/20 text-yellow-400"
        }>
          {value}
        </Badge>
      )
    },
  ];

  const statsData = [
    { 
      title: "Total Transactions", 
      value: stats?.total.count.toString() || "0", 
      change: stats?.total.change || "+0%",
      icon: DollarSign,
      color: "text-blue-400"
    },
    { 
      title: "Successful", 
      value: stats?.successful.count.toString() || "0", 
      change: stats?.successful.change || "+0%",
      icon: CheckCircle,
      color: "text-green-400"
    },
    { 
      title: "Failed", 
      value: stats?.failed.count.toString() || "0", 
      change: stats?.failed.change || "+0%",
      icon: XCircle,
      color: "text-red-400"
    },
    { 
      title: "Pending", 
      value: stats?.pending.count.toString() || "0", 
      change: stats?.pending.change || "+0%",
      icon: Clock,
      color: "text-yellow-400"
    },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={loading} message="Processing..." />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <CreditCard className="w-8 h-8 text-primary" />
              Payment Gateway
            </h1>
            <p className="text-muted-foreground mt-1">
              Configure payment providers and monitor transactions
            </p>
          </div>
          <Button 
            onClick={() => setIsAddGatewayOpen(true)}
            className="metallic-gradient"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Gateway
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

        <Tabs defaultValue="providers" className="space-y-6">
          <TabsList className="glass-card">
            <TabsTrigger value="providers">Payment Providers</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="providers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gateways.map((gateway) => (
                <Card key={gateway.id} className="glass-card p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">
                        {gateway.provider === 'STRIPE' ? (
                           <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                             <rect width="128" height="128" rx="20" fill="#635BFF"/>
                             <path fill="#fff" d="M64 38c-10 0-16 4-16 12 0 18 26 12 26 20 0 4-4 6-10 6-6 0-12-2-16-4v10c4 2 10 4 18 4 12 0 18-6 18-14 0-18-26-12-26-20 0-4 4-6 6-6 4 0 8 2 12 4V40c-4-2-8-2-12-2z"/>
                           </svg>
                         ) : 
                         gateway.provider === 'RAZORPAY' ? (
                           <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                             <rect width="256" height="256" rx="32" fill="#0C2451"/>
                             <path d="M80 176L176 80h-48L80 176z" fill="#00B9FF"/>
                           </svg>
                         ) : 
                         gateway.provider === 'PAYPAL' ? '🅿️' : 
                         gateway.provider === 'PAYTM' ? (
                           <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                             <rect width="256" height="256" rx="32" fill="#00B9F1"/>
                             <text x="128" y="140" textAnchor="middle" fontSize="72" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fill="#FFFFFF" letterSpacing="0">PAYTM</text>
                           </svg>
                         ) :
                         gateway.provider === 'PHONEPE' ? (
                           <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                             <circle cx="64" cy="64" r="64" fill="#5F259F"/>
                             <path fill="#fff" d="M52 30h20c14 0 24 8 24 20s-10 20-24 20H64v28H52V30zm12 28h8c8 0 12-4 12-8s-4-8-12-8h-8v16z"/>
                           </svg>
                         ) :
                         gateway.provider === 'GPAY' ? '🔵' :
                         gateway.provider === 'CASHFREE' ? (
                           <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                             <rect width="128" height="128" rx="20" fill="#2D9CDB"/>
                             <path fill="#fff" d="M64 32a32 32 0 1032 32H80a16 16 0 11-16-16V32z"/>
                           </svg>
                         ) :
                         '💳'}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{gateway.provider}</h3>
                        <Badge variant={gateway.isTestMode ? "secondary" : "default"}>
                          {gateway.isTestMode ? 'Test' : 'Live'} Mode
                        </Badge>
                      </div>
                    </div>
                    <Switch
                      checked={gateway.status === 'ACTIVE'}
                      onCheckedChange={() => handleToggleProvider(gateway.provider)}
                    />
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Currency</span>
                      <span className="font-medium">{gateway.currency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant={gateway.status === 'ACTIVE' ? "default" : "outline"}>
                        {gateway.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        setSelectedGateway(gateway);
                        setApiKeys({
                          publicKey: gateway.isTestMode ? (gateway.testPublicKey || '') : (gateway.livePublicKey || ''),
                          secretKey: gateway.isTestMode ? (gateway.testSecretKey || '') : (gateway.liveSecretKey || ''),
                          currency: gateway.currency || 'USD'
                        });
                      }}
                    >
                      Configure Keys
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleToggleMode(gateway.provider)}
                    >
                      Switch to {gateway.isTestMode ? "Live" : "Test"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* API Keys Configuration */}
            {selectedGateway && (
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">
                  Configure {selectedGateway.provider} API Keys
                </h3>
                <div className="space-y-4 max-w-2xl">
                  <div className="space-y-2">
                    <Label>Public/Publishable Key</Label>
                    <Input
                      type="text"
                      value={apiKeys.publicKey}
                      onChange={(e) => setApiKeys(prev => ({ ...prev, publicKey: e.target.value }))}
                      className="glass-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Secret Key</Label>
                    <Input
                      type="text"
                      value={apiKeys.secretKey}
                      onChange={(e) => setApiKeys(prev => ({ ...prev, secretKey: e.target.value }))}
                      className="glass-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Currency</Label>
                    <Select
                      value={apiKeys.currency}
                      onValueChange={(value) => setApiKeys(prev => ({ ...prev, currency: value }))}
                    >
                      <SelectTrigger className="glass-card">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                        <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleSaveKeys}>
                    Save API Keys
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="transactions">
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <Input
                  placeholder="Search transactions..."
                  className="max-w-sm"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                />
                <Select value={filters.paymentType} onValueChange={(value) => setFilters(prev => ({ ...prev, paymentType: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Payment Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="DEPOSIT">Deposit</SelectItem>
                    <SelectItem value="WITHDRAWAL">Withdrawal</SelectItem>
                    <SelectItem value="REFUND">Refund</SelectItem>
                    <SelectItem value="TRANSFER">Transfer</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filters.paymentMethod} onValueChange={(value) => setFilters(prev => ({ ...prev, paymentMethod: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Payment Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Methods</SelectItem>
                    <SelectItem value="CREDIT_CARD">Credit Card</SelectItem>
                    <SelectItem value="DEBIT_CARD">Debit Card</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="WALLET">Wallet</SelectItem>
                    <SelectItem value="NET_BANKING">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filters.paymentStatus} onValueChange={(value) => setFilters(prev => ({ ...prev, paymentStatus: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Payment Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="SUCCESS">Success</SelectItem>
                    <SelectItem value="FAILED">Failed</SelectItem>
                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    <SelectItem value="REFUNDED">Refunded</SelectItem>
                    <SelectItem value="PROCESSING">Processing</SelectItem>
                    <SelectItem value="EXPIRED">Expired</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filters.gatewayName} onValueChange={(value) => setFilters(prev => ({ ...prev, gatewayName: value === 'all' ? '' : value }))}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Gateway" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Gateways</SelectItem>
                    <SelectItem value="RAZORPAY">Razorpay</SelectItem>
                    <SelectItem value="STRIPE">Stripe</SelectItem>
                    <SelectItem value="PAYPAL">PayPal</SelectItem>
                    <SelectItem value="PAYTM">Paytm</SelectItem>
                    <SelectItem value="PHONEPE">PhonePe</SelectItem>
                    <SelectItem value="GPAY">Google Pay</SelectItem>
                    <SelectItem value="CASHFREE">Cashfree</SelectItem>
                    <SelectItem value="AMAZON_PAY">Amazon Pay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DataTable
                columns={transactionColumns}
                data={payments}
                onView={(txn) => toast({
                  title: "Transaction Details",
                  description: `Viewing transaction: ${txn.transactionId}`,
                })}
                searchPlaceholder=""
              />
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Payment Settings</h3>
                <Button 
                  onClick={() => {
                    setEditingSettings(null);
                    setSettingsForm({
                      gatewayName: '' as PaymentGatewayProvider,
                      minAmount: 0,
                      maxAmount: 0,
                      globalPaymentLimit: 0,
                      enableAutoRefunds: false,
                      sendEmailNotifications: false,
                      enableWebhookEvents: false,
                      webhookUrl: ''
                    });
                    setIsSettingsDialogOpen(true);
                  }}
                  className="metallic-gradient"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Settings
                </Button>
              </div>
              
              <DataTable
                columns={settingsColumns}
                data={settings}
                onEdit={handleEditSettings}
                onDelete={(setting) => handleDeleteSettings(setting.id)}
                searchPlaceholder="Search payment settings..."
              />
            </div>
          </TabsContent>
        </Tabs>

        {/* Add Payment Gateway Dialog */}
        <Dialog open={isAddGatewayOpen} onOpenChange={setIsAddGatewayOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Payment Gateway</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Payment Provider</Label>
                  <Select 
                    value={gatewayForm.provider} 
                    onValueChange={(value) => setGatewayForm(prev => ({ ...prev, provider: value as PaymentGatewayProvider }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RAZORPAY">Razorpay</SelectItem>
                      <SelectItem value="STRIPE">Stripe</SelectItem>
                      <SelectItem value="PAYPAL">PayPal</SelectItem>
                      <SelectItem value="PAYTM">Paytm</SelectItem>
                      <SelectItem value="PHONEPE">PhonePe</SelectItem>
                      <SelectItem value="GPAY">Google Pay</SelectItem>
                      <SelectItem value="AMAZON_PAY">Amazon Pay</SelectItem>
                      <SelectItem value="CASHFREE">Cashfree</SelectItem>
                      <SelectItem value="INSTAMOJO">Instamojo</SelectItem>
                      <SelectItem value="CCAVENUE">CCAvenue</SelectItem>
                      <SelectItem value="BILLDESK">BillDesk</SelectItem>
                      <SelectItem value="HDFC_PAYMENT_GATEWAY">HDFC Payment Gateway</SelectItem>
                      <SelectItem value="ICICI_PAYMENT_GATEWAY">ICICI Payment Gateway</SelectItem>
                      <SelectItem value="SBI_EPAY">SBI ePay</SelectItem>
                      <SelectItem value="AXIS_PAYMENT_GATEWAY">Axis Payment Gateway</SelectItem>
                      <SelectItem value="KOTAK_PAYMENT_GATEWAY">Kotak Payment Gateway</SelectItem>
                      <SelectItem value="PAYUMONEY">PayUMoney</SelectItem>
                      <SelectItem value="MOBIKWIK">MobiKwik</SelectItem>
                      <SelectItem value="FREECHARGE">FreeCharge</SelectItem>
                      <SelectItem value="AIRTEL_MONEY">Airtel Money</SelectItem>
                      <SelectItem value="JIO_MONEY">Jio Money</SelectItem>
                      <SelectItem value="OXIGEN_WALLET">Oxigen Wallet</SelectItem>
                      <SelectItem value="CITRUS_PAY">Citrus Pay</SelectItem>
                      <SelectItem value="ZAAKPAY">ZaakPay</SelectItem>
                      <SelectItem value="ATOM_PAYNETZ">Atom PayNetz</SelectItem>
                      <SelectItem value="DIRECPAY">DirecPay</SelectItem>
                      <SelectItem value="TECHPROCESS">TechProcess</SelectItem>
                      <SelectItem value="WORLDLINE">Worldline</SelectItem>
                      <SelectItem value="MANUAL">Manual</SelectItem>
                      <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                      <SelectItem value="CASH">Cash</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Currency</Label>
                  <Select 
                    value={gatewayForm.currency} 
                    onValueChange={(value) => setGatewayForm(prev => ({ ...prev, currency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Test Public Key</Label>
                  <Input
                    value={gatewayForm.testPublicKey}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, testPublicKey: e.target.value }))}
                    placeholder="Test public key"
                  />
                </div>
                <div>
                  <Label>Test Secret Key</Label>
                  <Input
                    type="password"
                    value={gatewayForm.testSecretKey}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, testSecretKey: e.target.value }))}
                    placeholder="Test secret key"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Live Public Key</Label>
                  <Input
                    value={gatewayForm.livePublicKey}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, livePublicKey: e.target.value }))}
                    placeholder="Live public key"
                  />
                </div>
                <div>
                  <Label>Live Secret Key</Label>
                  <Input
                    type="password"
                    value={gatewayForm.liveSecretKey}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, liveSecretKey: e.target.value }))}
                    placeholder="Live secret key"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Merchant ID</Label>
                  <Input
                    value={gatewayForm.merchantId}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, merchantId: e.target.value }))}
                    placeholder="Merchant ID"
                  />
                </div>
                <div>
                  <Label>API Endpoint</Label>
                  <Input
                    value={gatewayForm.apiEndpoint}
                    onChange={(e) => setGatewayForm(prev => ({ ...prev, apiEndpoint: e.target.value }))}
                    placeholder="API endpoint URL"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddGatewayOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGateway} className="metallic-gradient">
                  Add Gateway
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Payment Settings Dialog */}
        <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingSettings ? 'Edit' : 'Add'} Payment Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Gateway Name</Label>
                  <Select 
                    value={settingsForm.gatewayName} 
                    onValueChange={(value) => setSettingsForm(prev => ({ ...prev, gatewayName: value as PaymentGatewayProvider }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gateway" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RAZORPAY">Razorpay</SelectItem>
                      <SelectItem value="STRIPE">Stripe</SelectItem>
                      <SelectItem value="PAYPAL">PayPal</SelectItem>
                      <SelectItem value="PAYTM">Paytm</SelectItem>
                      <SelectItem value="PHONEPE">PhonePe</SelectItem>
                      <SelectItem value="GPAY">Google Pay</SelectItem>
                      <SelectItem value="CASHFREE">Cashfree</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Min Amount</Label>
                  <Input
                    type="number"
                    value={settingsForm.minAmount}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, minAmount: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Max Amount</Label>
                  <Input
                    type="number"
                    value={settingsForm.maxAmount}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, maxAmount: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
                <div>
                  <Label>Global Payment Limit</Label>
                  <Input
                    type="number"
                    value={settingsForm.globalPaymentLimit}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, globalPaymentLimit: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
              </div>
              <div>
                <Label>Webhook URL</Label>
                <Input
                  value={settingsForm.webhookUrl}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, webhookUrl: e.target.value }))}
                  placeholder="https://yourapp.com/webhook/payments"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Enable Auto Refunds</Label>
                  <Switch
                    checked={settingsForm.enableAutoRefunds}
                    onCheckedChange={(checked) => setSettingsForm(prev => ({ ...prev, enableAutoRefunds: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Send Email Notifications</Label>
                  <Switch
                    checked={settingsForm.sendEmailNotifications}
                    onCheckedChange={(checked) => setSettingsForm(prev => ({ ...prev, sendEmailNotifications: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Enable Webhook Events</Label>
                  <Switch
                    checked={settingsForm.enableWebhookEvents}
                    onCheckedChange={(checked) => setSettingsForm(prev => ({ ...prev, enableWebhookEvents: checked }))}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsSettingsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveSettings} className="metallic-gradient">
                  {editingSettings ? 'Update' : 'Create'} Settings
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default PaymentGateway;