import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/DataTable";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Upload, CheckCircle, XCircle, Clock, AlertTriangle, Eye } from "lucide-react";
import { toast } from "sonner";

interface Document {
  id: string;
  driverName: string;
  driverId: string;
  documentType: string;
  fileName: string;
  uploadDate: string;
  expiryDate: string;
  status: "Pending" | "Approved" | "Rejected" | "Expired";
  notes?: string;
}

const Documents = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(null);

  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "DOC-001",
      driverName: "Mike Smith",
      driverId: "DRV-123",
      documentType: "Driver License",
      fileName: "license_front.pdf",
      uploadDate: "2025-01-05",
      expiryDate: "2026-01-05",
      status: "Pending",
    },
    {
      id: "DOC-002",
      driverName: "Sarah Wilson",
      driverId: "DRV-124",
      documentType: "Vehicle Insurance",
      fileName: "insurance.pdf",
      uploadDate: "2025-01-04",
      expiryDate: "2025-12-31",
      status: "Approved",
    },
    {
      id: "DOC-003",
      driverName: "Tom Brown",
      driverId: "DRV-125",
      documentType: "Vehicle Registration",
      fileName: "registration.pdf",
      uploadDate: "2025-01-03",
      expiryDate: "2025-02-01",
      status: "Expired",
    },
    {
      id: "DOC-004",
      driverName: "David Lee",
      driverId: "DRV-126",
      documentType: "Background Check",
      fileName: "background_check.pdf",
      uploadDate: "2025-01-02",
      expiryDate: "2026-01-02",
      status: "Rejected",
      notes: "Document not clear, please re-upload"
    },
  ]);

  const documentTypes = [
    "Driver License",
    "Vehicle Insurance",
    "Vehicle Registration",
    "Background Check",
    "ID Proof",
    "Address Proof",
    "Vehicle Photos",
  ];

  const handleApproveReject = () => {
    if (!selectedDoc || !actionType) return;

    setIsLoading(true);
    setTimeout(() => {
      setDocuments(documents.map(doc =>
        doc.id === selectedDoc.id
          ? { ...doc, status: actionType === "approve" ? "Approved" : "Rejected" }
          : doc
      ));
      toast.success(`Document ${actionType === "approve" ? "approved" : "rejected"} successfully`);
      setIsLoading(false);
      setIsDialogOpen(false);
      setSelectedDoc(null);
      setActionType(null);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-500/20 text-yellow-400";
      case "Approved": return "bg-green-500/20 text-green-400";
      case "Rejected": return "bg-red-500/20 text-red-400";
      case "Expired": return "bg-gray-500/20 text-gray-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending": return <Clock className="w-4 h-4" />;
      case "Approved": return <CheckCircle className="w-4 h-4" />;
      case "Rejected": return <XCircle className="w-4 h-4" />;
      case "Expired": return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const documentColumns = [
    { key: "id", label: "Document ID" },
    { key: "driverName", label: "Driver Name" },
    { key: "driverId", label: "Driver ID" },
    { key: "documentType", label: "Document Type" },
    { key: "uploadDate", label: "Upload Date" },
    { 
      key: "expiryDate", 
      label: "Expiry Date",
      render: (value: string, row: Document) => {
        const isExpiringSoon = new Date(value) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        return (
          <span className={isExpiringSoon ? "text-red-400 font-semibold" : ""}>
            {value}
            {isExpiringSoon && " ⚠️"}
          </span>
        );
      }
    },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge className={`${getStatusColor(value)} flex items-center gap-1 w-fit`}>
          {getStatusIcon(value)}
          {value}
        </Badge>
      )
    },
  ];

  const stats = [
    { title: "Total Documents", value: documents.length, icon: FileText, color: "text-blue-400" },
    { title: "Pending Review", value: documents.filter(d => d.status === "Pending").length, icon: Clock, color: "text-yellow-400" },
    { title: "Approved", value: documents.filter(d => d.status === "Approved").length, icon: CheckCircle, color: "text-green-400" },
    { title: "Expiring Soon", value: documents.filter(d => new Date(d.expiryDate) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)).length, icon: AlertTriangle, color: "text-red-400" },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Processing..." />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <FileText className="w-8 h-8 text-primary" />
              Document Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage driver verification documents and approvals
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-secondary/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="glass-card">
            <TabsTrigger value="all">All Documents</TabsTrigger>
            <TabsTrigger value="pending">Pending ({documents.filter(d => d.status === "Pending").length})</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="expired">Expired/Expiring</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <DataTable
              columns={documentColumns}
              data={documents}
              searchPlaceholder="Search documents..."
              onView={(doc) => {
                setSelectedDoc(doc);
                setIsDialogOpen(true);
              }}
              onEdit={(doc) => toast.info(`Requesting re-upload for ${doc.id}`)}
              onDelete={(doc) => {
                setIsLoading(true);
                setTimeout(() => {
                  setDocuments(documents.filter(d => d.id !== doc.id));
                  toast.success("Document deleted");
                  setIsLoading(false);
                }, 500);
              }}
            />
          </TabsContent>

          <TabsContent value="pending">
            <DataTable
              columns={documentColumns}
              data={documents.filter(d => d.status === "Pending")}
              searchPlaceholder="Search pending documents..."
              onView={(doc) => {
                setSelectedDoc(doc);
                setIsDialogOpen(true);
              }}
            />
          </TabsContent>

          <TabsContent value="approved">
            <DataTable
              columns={documentColumns}
              data={documents.filter(d => d.status === "Approved")}
              searchPlaceholder="Search approved documents..."
              onView={(doc) => {
                setSelectedDoc(doc);
                setIsDialogOpen(true);
              }}
            />
          </TabsContent>

          <TabsContent value="expired">
            <DataTable
              columns={documentColumns}
              data={documents.filter(d => 
                d.status === "Expired" || 
                new Date(d.expiryDate) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
              )}
              searchPlaceholder="Search expired documents..."
              onView={(doc) => {
                setSelectedDoc(doc);
                setIsDialogOpen(true);
              }}
            />
          </TabsContent>
        </Tabs>

        {/* Document Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="glass-card max-w-2xl">
            <DialogHeader>
              <DialogTitle>Document Details</DialogTitle>
            </DialogHeader>
            {selectedDoc && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Document ID</Label>
                    <p className="font-mono">{selectedDoc.id}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Status</Label>
                    <Badge className={`${getStatusColor(selectedDoc.status)} w-fit`}>
                      {selectedDoc.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Driver Name</Label>
                    <p>{selectedDoc.driverName}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Driver ID</Label>
                    <p className="font-mono">{selectedDoc.driverId}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Document Type</Label>
                    <p>{selectedDoc.documentType}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">File Name</Label>
                    <p className="text-sm">{selectedDoc.fileName}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Upload Date</Label>
                    <p>{selectedDoc.uploadDate}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Expiry Date</Label>
                    <p>{selectedDoc.expiryDate}</p>
                  </div>
                </div>

                {selectedDoc.notes && (
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Notes</Label>
                    <p className="text-sm bg-secondary/30 p-3 rounded-lg">{selectedDoc.notes}</p>
                  </div>
                )}

                <div className="border border-white/10 rounded-lg p-8 bg-secondary/20">
                  <div className="text-center space-y-2">
                    <FileText className="w-16 h-16 text-primary mx-auto" />
                    <p className="text-sm text-muted-foreground">Document Preview</p>
                    <p className="text-xs text-muted-foreground">{selectedDoc.fileName}</p>
                  </div>
                </div>

                {selectedDoc.status === "Pending" && (
                  <div className="flex gap-2 pt-4">
                    <Button
                      className="flex-1 gap-2"
                      onClick={() => {
                        setActionType("approve");
                        handleApproveReject();
                      }}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve Document
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1 gap-2"
                      onClick={() => {
                        setActionType("reject");
                        handleApproveReject();
                      }}
                    >
                      <XCircle className="w-4 h-4" />
                      Reject Document
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Documents;