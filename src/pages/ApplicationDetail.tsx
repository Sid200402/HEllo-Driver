import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useApplications } from "@/hooks/useApplications";
import { useToast } from "@/hooks/use-toast";
import {
    ArrowLeft,
    Phone,
    Mail,
    Calendar,
    Clock,
    CheckCircle,
    FileText,
    Users,
    User as UserIcon,
    XCircle,
    MapPin
} from "lucide-react";

const ApplicationDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { toast } = useToast();
    const { selectedApplication, loading, getApplicationById, clearSelected, updateStatus, updateDocStatus } = useApplications();
    const [remarks, setRemarks] = useState("");

    const handleStatusUpdate = async (status: 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW') => {
        if (!selectedApplication) return;
        
        try {
            await updateStatus({
                id: selectedApplication.applicationId || selectedApplication.id,
                status,
                remarks: remarks || undefined
            });
            const statusText = status === "APPROVED" ? "approved" : status === "REJECTED" ? "rejected" : "moved to under review";
            toast({
                title: `Application ${status === "APPROVED" ? "Approved" : status === "REJECTED" ? "Rejected" : "Under Review"}`,
                description: `Application has been ${statusText} successfully.`,
            });
            setRemarks("");
            if (id) {
                getApplicationById(id);
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update application status",
                variant: "destructive",
            });
        }
    };

    useEffect(() => {
        if (id) {
            getApplicationById(id).catch((error) => {
                toast({
                    title: "Error",
                    description: "Failed to load application details",
                    variant: "destructive",
                });
            });
        }
        return () => {
            clearSelected();
        };
    }, [id]);

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
                </div>
            </DashboardLayout>
        );
    }

    if (!selectedApplication && !loading) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <UserIcon className="w-16 h-16 text-muted-foreground" />
                    <h2 className="text-xl font-semibold">Application not found</h2>
                    <p className="text-muted-foreground">Application ID: {id}</p>
                    <Button onClick={() => navigate("/dashboard/driver-applications")}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Applications
                    </Button>
                </div>
            </DashboardLayout>
        );
    }

    const application = selectedApplication;
    const fullName = `${application.driver?.firstName || application.firstName} ${application.driver?.lastName || application.lastName}`.trim();
    const initials = `${application.driver?.firstName?.[0] || application.firstName?.[0] || ''}${application.driver?.lastName?.[0] || application.lastName?.[0] || ''}`.toUpperCase();

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/driver-applications")}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold metallic-text">Application Details</h1>
                        <p className="text-muted-foreground">Driver application review and management</p>
                    </div>
                </div>

                {/* Application Info Card */}
                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="w-24 h-24">
                                    <AvatarImage src={application.driver?.profilePicture || application.profilePicture || ''} />
                                    <AvatarFallback className="text-2xl bg-gradient-to-br from-primary/50 to-primary/20">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="text-2xl font-bold">{fullName}</h2>
                                    <p className="text-muted-foreground">Application ID: {application.id || application.applicationId}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="default" className={
                                            application.status === 'APPROVED' ? 'bg-green-500/20 text-green-400' :
                                            application.status === 'REJECTED' ? 'bg-red-500/20 text-red-400' :
                                            application.status === 'UNDER_REVIEW' ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-gray-500/20 text-gray-400'
                                        }>
                                            {application.status}
                                        </Badge>
                                        <Badge variant="outline" className={
                                            application.registrationStep === 'COMPLETED' ? 'border-green-500/50 text-green-400' :
                                            'border-yellow-500/50 text-yellow-400'
                                        }>
                                            {application.registrationStep}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Phone className="w-4 h-4" />
                                        <span className="text-xs">Phone</span>
                                    </div>
                                    <p className="font-medium">{application.account?.phoneNumber || application.phone}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Mail className="w-4 h-4" />
                                        <span className="text-xs">Email</span>
                                    </div>
                                    <p className="font-medium text-sm truncate">{application.account?.email || application.email || 'Not provided'}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-xs">City</span>
                                    </div>
                                    <p className="font-medium">{application.driver?.city?.name || 'Not provided'}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-xs">Submitted</span>
                                    </div>
                                    <p className="font-medium">{new Date(application.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Application Status</p>
                            <p className="text-2xl font-bold">{application.status}</p>
                            <p className="text-xs text-muted-foreground mt-1">Current status</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Registration Step</p>
                            <p className="text-2xl font-bold text-yellow-500">{application.registrationStep}</p>
                            <p className="text-xs text-muted-foreground mt-1">Progress</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Documents</p>
                            <p className="text-2xl font-bold text-blue-500">
                                {application.driver?.documents?.filter(doc => doc.verificationStatus === 'ACTIVE').length || 0}/
                                {application.driver?.documents?.length || 0}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">Verified</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Account Status</p>
                            <p className="text-2xl font-bold text-purple-500">{application.account?.status}</p>
                            <p className="text-xs text-muted-foreground mt-1">Account state</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs Content */}
                <Tabs defaultValue="details">
                    <TabsList className="glass-card">
                        <TabsTrigger value="details">Application Details</TabsTrigger>
                        <TabsTrigger value="documents">Documents</TabsTrigger>
                        <TabsTrigger value="review">Review & Actions</TabsTrigger>
                        <TabsTrigger value="activity">Activity Log</TabsTrigger>
                    </TabsList>

                    <TabsContent value="details">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Personal Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">First Name</p>
                                            <p className="font-medium">{application.driver?.firstName || application.firstName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Name</p>
                                            <p className="font-medium">{application.driver?.lastName || application.lastName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Middle Name</p>
                                            <p className="font-medium">{application.driver?.middleName || application.middleName || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Gender</p>
                                            <p className="font-medium">{application.driver?.gender || 'Not specified'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Date of Birth</p>
                                            <p className="font-medium">
                                                {application.driver?.dateOfBirth ? new Date(application.driver.dateOfBirth).toLocaleDateString() : 'Not provided'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Phone</p>
                                            <p className="font-medium">{application.account?.phoneNumber || application.phone}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="font-medium">{application.account?.email || application.email || 'Not provided'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Address</p>
                                            <p className="font-medium">{application.driver?.address || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Pincode</p>
                                            <p className="font-medium">{application.driver?.pincode || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">State</p>
                                            <p className="font-medium">{application.driver?.state?.name || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">City</p>
                                            <p className="font-medium">{application.driver?.city?.name || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Driving Experience</p>
                                            <p className="font-medium">{application.driver?.drivingExperience || 'Not provided'}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Application Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Application ID</p>
                                            <p className="font-medium">{application.id || application.applicationId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Driver ID</p>
                                            <p className="font-medium">{application.driverId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Account ID</p>
                                            <p className="font-medium">{application.accountId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">User ID</p>
                                            <p className="font-medium">{application.account?.userId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Status</p>
                                            <Badge className={
                                                application.status === 'APPROVED' ? 'bg-green-500/20 text-green-400' :
                                                application.status === 'REJECTED' ? 'bg-red-500/20 text-red-400' :
                                                application.status === 'UNDER_REVIEW' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-gray-500/20 text-gray-400'
                                            }>
                                                {application.status}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Registration Step</p>
                                            <Badge variant="outline">
                                                {application.registrationStep}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Application Created</p>
                                            <p className="font-medium">{new Date(application.createdAt).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Updated</p>
                                            <p className="font-medium">{new Date(application.updatedAt).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Submitted At</p>
                                            <p className="font-medium">{application.submittedAt ? new Date(application.submittedAt).toLocaleString() : 'Not submitted'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Reviewed At</p>
                                            <p className="font-medium">{application.reviewedAt ? new Date(application.reviewedAt).toLocaleString() : 'Not reviewed'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Reviewed By</p>
                                            <p className="font-medium">{application.reviewedBy || 'Not reviewed'}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="documents">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="w-5 h-5" />
                                    Application Documents
                                </CardTitle>
                                <CardDescription>
                                    Uploaded documents and verification status
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {application.driver?.documents?.length > 0 ? (
                                        application.driver.documents.map((doc, index) => (
                                            <div key={index} className="flex items-center justify-between p-4 glass-card rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <FileText className="w-5 h-5 text-muted-foreground" />
                                                    <div>
                                                        <p className="font-medium">{doc.documentType}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Status: {doc.verificationStatus}
                                                        </p>
                                                        {doc.rejectionReason && (
                                                            <p className="text-sm text-red-400">
                                                                Reason: {doc.rejectionReason}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant={doc.verificationStatus === 'ACTIVE' ? 'default' : 'secondary'}>
                                                        {doc.verificationStatus === 'ACTIVE' ? 'Verified' : 'Pending'}
                                                    </Badge>
                                                    {doc.documentUrl && (
                                                        <Button size="sm" variant="outline" onClick={() => window.open(doc.documentUrl, '_blank')}>
                                                            View
                                                        </Button>
                                                    )}
                                                    <Button
                                                        size="sm"
                                                        variant={doc.verificationStatus === 'ACTIVE' ? "outline" : "default"}
                                                        onClick={async () => {
                                                            try {
                                                                const newStatus = doc.verificationStatus === 'ACTIVE' ? 'REJECTED' : 'ACTIVE';
                                                                await updateDocStatus({ 
                                                                    documentId: doc.documentType, 
                                                                    verificationStatus: newStatus,
                                                                    rejectionReason: newStatus === 'REJECTED' ? 'Document verification failed' : undefined
                                                                });
                                                                toast({
                                                                    title: "Document Updated",
                                                                    description: `Document ${newStatus === 'ACTIVE' ? 'verified' : 'rejected'} successfully.`,
                                                                });
                                                                if (id) {
                                                                    getApplicationById(id);
                                                                }
                                                            } catch (error) {
                                                                toast({
                                                                    title: "Error",
                                                                    description: "Failed to update document status",
                                                                    variant: "destructive",
                                                                });
                                                            }
                                                        }}
                                                    >
                                                        {doc.verificationStatus === 'ACTIVE' ? "Reject" : "Verify"}
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-8">
                                            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                            <p className="text-muted-foreground">No documents uploaded</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="review">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Application Review</CardTitle>
                                <CardDescription>
                                    Review application and take action
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {application.remarks && (
                                        <div className="glass-card p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Previous Remarks</h4>
                                            <p className="text-sm">{application.remarks}</p>
                                        </div>
                                    )}

                                    <div className="space-y-3">
                                        <Label>Review Notes</Label>
                                        <Textarea 
                                            value={remarks}
                                            onChange={(e) => setRemarks(e.target.value)}
                                            placeholder="Add any notes about this application..." 
                                            className="min-h-[100px]"
                                        />
                                    </div>

                                    {application.status === 'PENDING' && (
                                        <div className="flex gap-3">
                                            <Button 
                                                variant="outline" 
                                                onClick={() => handleStatusUpdate("UNDER_REVIEW")}
                                                className="gap-2"
                                            >
                                                <Clock className="w-4 h-4" />
                                                Under Review
                                            </Button>
                                            <Button 
                                                variant="destructive" 
                                                onClick={() => handleStatusUpdate("REJECTED")}
                                                className="gap-2"
                                            >
                                                <XCircle className="w-4 h-4" />
                                                Reject Application
                                            </Button>
                                            <Button 
                                                onClick={() => handleStatusUpdate("APPROVED")}
                                                className="gap-2"
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                                Approve Application
                                            </Button>
                                        </div>
                                    )}

                                    {application.status === 'UNDER_REVIEW' && (
                                        <div className="flex gap-3">
                                            <Button 
                                                variant="destructive" 
                                                onClick={() => handleStatusUpdate("REJECTED")}
                                                className="gap-2"
                                            >
                                                <XCircle className="w-4 h-4" />
                                                Reject Application
                                            </Button>
                                            <Button 
                                                onClick={() => handleStatusUpdate("APPROVED")}
                                                className="gap-2"
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                                Approve Application
                                            </Button>
                                        </div>
                                    )}

                                    {(application.status === 'APPROVED' || application.status === 'REJECTED') && (
                                        <div className="glass-card p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Application {application.status}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                This application has been {application.status.toLowerCase()}.
                                                {application.reviewedAt && ` Reviewed on ${new Date(application.reviewedAt).toLocaleString()}`}
                                                {application.reviewedBy && ` by ${application.reviewedBy}`}.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="activity">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="w-5 h-5" />
                                    Activity Log
                                </CardTitle>
                                <CardDescription>
                                    Application timeline and changes
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-blue-500" />
                                            </div>
                                            <div className="w-px h-full bg-border flex-1 my-2" />
                                        </div>
                                        <div className="flex-1 glass-card p-4 rounded-lg">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="font-semibold">Application Created</h4>
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(application.createdAt).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Driver application was created with ID: {application.id || application.applicationId}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    {application.submittedAt && (
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                                </div>
                                                <div className="w-px h-full bg-border flex-1 my-2" />
                                            </div>
                                            <div className="flex-1 glass-card p-4 rounded-lg">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h4 className="font-semibold">Application Submitted</h4>
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(application.submittedAt).toLocaleString()}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    Application was submitted for review
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {application.reviewedAt && (
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                                    application.status === 'APPROVED' ? 'bg-green-500/20' :
                                                    application.status === 'REJECTED' ? 'bg-red-500/20' :
                                                    'bg-yellow-500/20'
                                                }`}>
                                                    {application.status === 'APPROVED' ? (
                                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                                    ) : application.status === 'REJECTED' ? (
                                                        <XCircle className="w-5 h-5 text-red-500" />
                                                    ) : (
                                                        <Clock className="w-5 h-5 text-yellow-500" />
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex-1 glass-card p-4 rounded-lg">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h4 className="font-semibold">Application {application.status}</h4>
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(application.reviewedAt).toLocaleString()}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    Application was {application.status.toLowerCase()}
                                                    {application.reviewedBy && ` by ${application.reviewedBy}`}
                                                </p>
                                                {application.remarks && (
                                                    <p className="text-sm mt-2 p-2 bg-muted/50 rounded">
                                                        {application.remarks}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </DashboardLayout>
    );
};

export default ApplicationDetail;