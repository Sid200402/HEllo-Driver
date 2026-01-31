import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, Headphones, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockTickets = [
  { id: "TKT-001", user: "John Doe", subject: "Payment Issue", category: "Payment", priority: "High", status: "Open", assignedTo: "Support Agent 1", createdAt: "2025-11-08 10:30", lastUpdated: "2025-11-08 14:20" },
  { id: "TKT-002", user: "Jane Smith", subject: "Driver Not Available", category: "Ride", priority: "Medium", status: "In Progress", assignedTo: "Support Agent 2", createdAt: "2025-11-08 09:15", lastUpdated: "2025-11-08 15:45" },
  { id: "TKT-003", user: "Robert Johnson", subject: "App Crash on Login", category: "Technical", priority: "Critical", status: "Open", assignedTo: "Tech Team", createdAt: "2025-11-08 11:45", lastUpdated: "2025-11-08 11:45" },
  { id: "TKT-004", user: "Emily Davis", subject: "Refund Request", category: "Payment", priority: "High", status: "Resolved", assignedTo: "Support Agent 1", createdAt: "2025-11-07 14:30", lastUpdated: "2025-11-08 09:20" },
  { id: "TKT-005", user: "Michael Wilson", subject: "Account Verification", category: "Account", priority: "Low", status: "Closed", assignedTo: "Support Agent 3", createdAt: "2025-11-07 08:00", lastUpdated: "2025-11-07 16:30" },
];

const responseTemplates = [
  { id: 1, name: "Payment Issue - Investigation", content: "Thank you for contacting us. We are currently investigating your payment issue. Our team will get back to you within 24 hours with an update." },
  { id: 2, name: "Refund Approved", content: "Your refund request has been approved. The amount will be credited to your account within 3-5 business days." },
  { id: 3, name: "Technical Issue - Escalated", content: "We have escalated your technical issue to our engineering team. We appreciate your patience and will update you as soon as we have more information." },
  { id: 4, name: "Account Verification Complete", content: "Your account has been successfully verified. You can now access all features of the platform." },
];

const Support = () => {
  const { toast } = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isResponseOpen, setIsResponseOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [formData, setFormData] = useState({
    subject: "",
    category: "",
    priority: "",
    description: "",
    assignTo: "",
  });

  const columns = [
    { key: "id", label: "Ticket ID" },
    { key: "user", label: "User" },
    { key: "subject", label: "Subject" },
    { key: "category", label: "Category" },
    {
      key: "priority",
      label: "Priority",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'Critical' ? 'bg-red-500/20 text-red-400' : ''}
          ${value === 'High' ? 'bg-orange-500/20 text-orange-400' : ''}
          ${value === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : ''}
          ${value === 'Low' ? 'bg-green-500/20 text-green-400' : ''}
        `}>
          {value}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => {
        const icons = {
          Open: Clock,
          "In Progress": AlertCircle,
          Resolved: CheckCircle,
          Closed: XCircle,
        };
        const Icon = icons[value as keyof typeof icons];
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit
            ${value === 'Open' ? 'bg-blue-500/20 text-blue-400' : ''}
            ${value === 'In Progress' ? 'bg-purple-500/20 text-purple-400' : ''}
            ${value === 'Resolved' ? 'bg-green-500/20 text-green-400' : ''}
            ${value === 'Closed' ? 'bg-gray-500/20 text-gray-400' : ''}
          `}>
            <Icon className="w-3 h-3" />
            {value}
          </span>
        );
      },
    },
    { key: "assignedTo", label: "Assigned To" },
    { key: "lastUpdated", label: "Last Updated" },
  ];

  const handleCreateTicket = () => {
    toast({
      title: "Ticket Created",
      description: `New support ticket created: ${formData.subject}`,
    });
    setIsCreateOpen(false);
    setFormData({ subject: "", category: "", priority: "", description: "", assignTo: "" });
  };

  const handleView = (ticket: any) => {
    setSelectedTicket(ticket);
    setIsResponseOpen(true);
  };

  const handleUseTemplate = (template: any) => {
    toast({
      title: "Template Applied",
      description: `Response template "${template.name}" has been applied`,
    });
  };

  const handleSendResponse = () => {
    toast({
      title: "Response Sent",
      description: "Your response has been sent to the user",
    });
    setIsResponseOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Headphones className="w-8 h-8" />
              Support Ticket System
            </h1>
            <p className="text-muted-foreground mt-2">Manage customer support tickets and responses</p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="metallic-gradient">
                <Plus className="w-4 h-4 mr-2" />
                Create Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create New Support Ticket</DialogTitle>
                <DialogDescription>Fill in the details to create a new support ticket</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input
                      placeholder="Enter ticket subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="glass-card border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="payment">Payment</SelectItem>
                        <SelectItem value="ride">Ride</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="account">Account</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Priority Level</Label>
                    <Select value={formData.priority} onValueChange={(v) => setFormData({ ...formData, priority: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Assign To</Label>
                    <Select value={formData.assignTo} onValueChange={(v) => setFormData({ ...formData, assignTo: v })}>
                      <SelectTrigger className="glass-card border-white/20">
                        <SelectValue placeholder="Select agent" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        <SelectItem value="agent1">Support Agent 1</SelectItem>
                        <SelectItem value="agent2">Support Agent 2</SelectItem>
                        <SelectItem value="agent3">Support Agent 3</SelectItem>
                        <SelectItem value="tech">Tech Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Describe the issue in detail..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="glass-card border-white/20 min-h-[120px]"
                  />
                </div>

                <Button onClick={handleCreateTicket} className="w-full metallic-gradient">
                  Create Ticket
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Total Tickets</p>
            <p className="text-2xl font-bold mt-1">1,456</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Open</p>
            <p className="text-2xl font-bold mt-1 text-blue-400">342</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-2xl font-bold mt-1 text-purple-400">189</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Resolved</p>
            <p className="text-2xl font-bold mt-1 text-green-400">845</p>
          </div>
          <div className="glass-card p-4 shine-effect">
            <p className="text-sm text-muted-foreground">Avg Response Time</p>
            <p className="text-2xl font-bold mt-1 text-cyan-400">2.5h</p>
          </div>
        </div>

        {/* Response Templates */}
        <Card className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Response Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {responseTemplates.map((template) => (
              <div key={template.id} className="glass-card p-4 hover:border-primary/50 transition-all cursor-pointer" onClick={() => handleUseTemplate(template)}>
                <h4 className="font-semibold mb-2">{template.name}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">{template.content}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Tickets Table */}
        <DataTable
          columns={columns}
          data={mockTickets}
          searchPlaceholder="Search tickets by ID, user, or subject..."
          onView={handleView}
        />

        {/* Response Dialog */}
        <Dialog open={isResponseOpen} onOpenChange={setIsResponseOpen}>
          <DialogContent className="glass-card border-white/20 max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Ticket Details & Response</DialogTitle>
              <DialogDescription>Ticket ID: {selectedTicket?.id}</DialogDescription>
            </DialogHeader>
            {selectedTicket && (
              <div className="space-y-4 mt-4">
                <div className="glass-card p-4 space-y-2">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">User</p>
                      <p className="font-semibold">{selectedTicket.user}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-semibold">{selectedTicket.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Priority</p>
                      <p className="font-semibold">{selectedTicket.priority}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Subject</p>
                    <p className="font-semibold">{selectedTicket.subject}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Your Response</Label>
                  <Textarea
                    placeholder="Type your response here..."
                    className="glass-card border-white/20 min-h-[150px]"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSendResponse} className="metallic-gradient flex-1">
                    Send Response
                  </Button>
                  <Select>
                    <SelectTrigger className="glass-card border-white/20 w-[200px]">
                      <SelectValue placeholder="Change Status" />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/20">
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Support;
