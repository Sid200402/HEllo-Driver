import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { useToast } from "@/hooks/use-toast";
import { useApplications } from "@/hooks/useApplications";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { UserCheck, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Application } from "@/store/slices/application/types";

const DriverApplications = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { applications, stats, loading, error, pagination, getApplications, getStats } = useApplications();
  const { formatDateValue } = useGlobalParameters();

  useEffect(() => {
    getApplications({ offset: 0, limit: 10 });
    getStats();
  }, []);

  const pendingApplications = applications.filter(app => {
    const status = app.applicationStatus || app.applicationstatus;
    return status === "PENDING" || status === "UNDER_REVIEW";
  });
  const underReviewApplications = applications.filter(app => 
    (app.applicationStatus || app.applicationstatus) === "UNDER_REVIEW"
  );
  const approvedApplications = applications.filter(app => 
    (app.applicationStatus || app.applicationstatus) === "APPROVED"
  );
  const rejectedApplications = applications.filter(app => 
    (app.applicationStatus || app.applicationstatus) === "REJECTED"
  );

  const applicationColumns = [
    { 
      key: "name", 
      label: "Name",
      render: (value: any, row: any) => {
        const name = row.applicant || `${row.firstName || ''} ${row.lastName || ''}`.trim();
        return name || 'N/A';
      }
    },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { 
      key: "submitted", 
      label: "Submitted",
      render: (value: any, row: any) => {
        const date = row.applicationDate || row.applicationdate;
        return formatDateValue(date);
      }
    },
    { 
      key: "documents", 
      label: "Documents",
      render: (value: any, row: any) => {
        const verifiedCount = row.documents?.filter((doc: any) => doc.isVerified === true).length || 0;
        const totalCount = row.documents?.length || 4;
        return `${verifiedCount}/${totalCount}`;
      }
    },
    { 
      key: "accountStatus", 
      label: "Account Status",
      render: (value: any, row: any) => {
        const status = row.accountStatus || 'UNKNOWN';
        return (
          <Badge variant={status === "ACTIVE" ? "default" : "secondary"}>
            {status}
          </Badge>
        );
      }
    },
    { 
      key: "applicationStatus", 
      label: "Application Status",
      render: (value: any, row: any) => {
        const status = row.applicationStatus || row.applicationstatus || 'UNKNOWN';
        const variant = 
          status === "APPROVED" ? "default" : 
          status === "REJECTED" ? "destructive" : 
          status === "UNDER_REVIEW" ? "secondary" :
          "outline";
        return <Badge variant={variant}>{status}</Badge>;
      }
    },
    { 
      key: "isVerified", 
      label: "Verified",
      render: (value: any, row: any) => {
        const verified = row.isVerified;
        return (
          <Badge variant={verified ? "default" : "destructive"}>
            {verified ? "Yes" : "No"}
          </Badge>
        );
      }
    },
  ];

  const documentsColumns = [
    { 
      key: "applicant", 
      label: "Applicant",
      render: (value: any, row: any) => {
        const name = row.applicant || `${row.firstName || ''} ${row.lastName || ''}`.trim();
        return name || 'N/A';
      }
    },
    { 
      key: "documenttype", 
      label: "Document Type",
      render: (value: any, row: any) => {
        // Show all document types for this applicant
        return row.documents?.map((doc: any) => doc.documentType).join(', ') || row.documenttype || 'N/A';
      }
    },
    { 
      key: "documentstatus", 
      label: "Status",
      render: (value: any, row: any) => {
        const verifiedCount = row.documents?.filter((doc: any) => doc.isVerified === true).length || 0;
        const totalCount = row.documents?.length || 4;
        const allVerified = verifiedCount === totalCount && totalCount > 0;
        return (
          <Badge variant={allVerified ? "default" : "secondary"}>
            {`${verifiedCount}/${totalCount} Verified`}
          </Badge>
        );
      }
    },
    { 
      key: "uploaddate", 
      label: "Upload Date",
      render: (value: any, row: any) => {
        const date = row.uploaddate || row.driverCreatedAt;
        return formatDateValue(date);
      }
    },
  ];

  const handleViewApplication = (app: Application) => {
    navigate(`/dashboard/applications/${app.applicationId || app.id}`);
  };

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={loading} message="Processing application..." />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Driver Applications</h1>
            <p className="text-muted-foreground mt-2">
              Manage driver onboarding workflow and approvals
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.pendingReview || 0}</div>
              <p className="text-xs text-muted-foreground">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Background Checks</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.backgroundChecks || 0}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.approvedToday || 0}</div>
              <p className="text-xs text-muted-foreground">Today's approvals</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Documents Pending</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.documentsPending || 0}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">Pending Applications</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Pending Applications</CardTitle>
                <CardDescription>
                  Review and process new driver applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={applicationColumns} 
                  data={pendingApplications}
                  onView={handleViewApplication}
                  loading={loading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approved" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Approved Applications</CardTitle>
                <CardDescription>
                  Successfully onboarded drivers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={applicationColumns} 
                  data={approvedApplications}
                  onView={handleViewApplication}
                  loading={loading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rejected" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Rejected Applications</CardTitle>
                <CardDescription>
                  Applications that did not meet requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={[
                    { 
                      key: "name", 
                      label: "Name",
                      render: (value: any, row: any) => {
                        const name = row.applicant || `${row.firstName || ''} ${row.lastName || ''}`.trim();
                        return name || 'N/A';
                      }
                    },
                    { key: "email", label: "Email" },
                    { 
                      key: "submitted", 
                      label: "Submitted",
                      render: (value: any, row: any) => {
                        const date = row.applicationDate || row.applicationdate;
                        return formatDateValue(date);
                      }
                    },
                    { 
                      key: "revieweddate", 
                      label: "Rejected Date",
                      render: (value: any, row: any) => {
                        const date = row.reviewedAt || row.revieweddate;
                        return date ? formatDateValue(date) : "-";
                      }
                    },
                    { key: "remarks", label: "Reason" },
                  ]} 
                  data={rejectedApplications}
                  loading={loading}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Document Verification</CardTitle>
                <CardDescription>
                  Review and verify uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={documentsColumns} 
                  data={applications}
                  loading={loading}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default DriverApplications;
