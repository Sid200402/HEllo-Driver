import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useDrivers } from "@/hooks/useDrivers";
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
    Car,
    Star,
    MapPin
} from "lucide-react";

const DriverDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { toast } = useToast();
    const { selectedDriver, loading, getDriverById, clearSelected, updateStatus } = useDrivers();

    const handleStatusUpdate = async (accountid: string, status: string) => {
        try {
            await updateStatus({ accountid, status: status as any });
            toast({
                title: "Status Updated",
                description: `Driver status has been updated to ${status}`,
            });
            if (id) {
                getDriverById(id);
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update driver status",
                variant: "destructive",
            });
        }
    };

    useEffect(() => {
        if (id) {
            getDriverById(id).catch((error) => {
                toast({
                    title: "Error",
                    description: "Failed to load driver details",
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

    if (!selectedDriver && !loading) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <Car className="w-16 h-16 text-muted-foreground" />
                    <h2 className="text-xl font-semibold">Driver not found</h2>
                    <p className="text-muted-foreground">Driver ID: {id}</p>
                    <Button onClick={() => navigate("/dashboard/drivers")}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Drivers
                    </Button>
                </div>
            </DashboardLayout>
        );
    }

    const driver = selectedDriver;
    const fullName = `${driver.firstName} ${driver.lastName}`.trim();
    const initials = `${driver.firstName?.[0] || ''}${driver.lastName?.[0] || ''}`.toUpperCase();

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/drivers")}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold metallic-text">Driver Profile</h1>
                        <p className="text-muted-foreground">Complete driver information and account details</p>
                    </div>
                </div>

                {/* Driver Info Card */}
                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="w-24 h-24">
                                    <AvatarImage src={driver.profilePicture || ''} />
                                    <AvatarFallback className="text-2xl bg-gradient-to-br from-primary/50 to-primary/20">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="text-2xl font-bold">{fullName}</h2>
                                    <p className="text-muted-foreground">ID: {driver.userId}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="default" className={
                                            driver.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                            driver.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                            'bg-red-500/20 text-red-400'
                                        }>
                                            {driver.status}
                                        </Badge>
                                        {driver.isVerified && (
                                            <Badge variant="outline" className="border-blue-500/50 text-blue-400">
                                                Verified
                                            </Badge>
                                        )}
                                        <Badge variant="outline" className={
                                            driver.activeStatus === 'ONLINE' ? 'border-green-500/50 text-green-400' :
                                            driver.activeStatus === 'OFFLINE' ? 'border-gray-500/50 text-gray-400' :
                                            'border-yellow-500/50 text-yellow-400'
                                        }>
                                            {driver.activeStatus}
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
                                    <p className="font-medium">{driver.phoneNumber}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Mail className="w-4 h-4" />
                                        <span className="text-xs">Email</span>
                                    </div>
                                    <p className="font-medium text-sm truncate">{driver.email || 'Not provided'}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Star className="w-4 h-4" />
                                        <span className="text-xs">Rating</span>
                                    </div>
                                    <p className="font-medium">{driver.rating || '0.0'}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-xs">Joined</span>
                                    </div>
                                    <p className="font-medium">{new Date(driver.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Total Rides</p>
                            <p className="text-2xl font-bold">{driver.totalRides || 0}</p>
                            <p className="text-xs text-muted-foreground mt-1">Completed</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Rating</p>
                            <p className="text-2xl font-bold text-yellow-500">{driver.rating || '0.0'}</p>
                            <p className="text-xs text-muted-foreground mt-1">Average rating</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Status</p>
                            <p className="text-2xl font-bold text-green-500">{driver.activeStatus}</p>
                            <p className="text-xs text-muted-foreground mt-1">Current status</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Experience</p>
                            <p className="text-2xl font-bold text-purple-500">{driver.drivingExperience || 'N/A'}</p>
                            <p className="text-xs text-muted-foreground mt-1">Years driving</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs Content */}
                <Tabs defaultValue="details">
                    <TabsList className="glass-card">
                        <TabsTrigger value="details">Personal Details</TabsTrigger>
                        <TabsTrigger value="documents">Documents</TabsTrigger>
                        <TabsTrigger value="activity">Activity Log</TabsTrigger>
                        <TabsTrigger value="settings">Account Settings</TabsTrigger>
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
                                            <p className="font-medium">{driver.firstName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Name</p>
                                            <p className="font-medium">{driver.lastName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Middle Name</p>
                                            <p className="font-medium">{driver.middleName || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Gender</p>
                                            <p className="font-medium">{driver.gender || 'Not specified'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Date of Birth</p>
                                            <p className="font-medium">
                                                {driver.dateOfBirth ? new Date(driver.dateOfBirth).toLocaleDateString() : 'Not provided'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Phone</p>
                                            <p className="font-medium">{driver.phoneNumber}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="font-medium">{driver.email || 'Not provided'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Address</p>
                                            <p className="font-medium">{driver.address || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Pincode</p>
                                            <p className="font-medium">{driver.pincode || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Driving Experience</p>
                                            <p className="font-medium">{driver.drivingExperience || 'Not provided'}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Account Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Driver ID</p>
                                            <p className="font-medium">{driver.userId}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Status</p>
                                            <Badge className={
                                                driver.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                driver.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                                'bg-red-500/20 text-red-400'
                                            }>
                                                {driver.status}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Active Status</p>
                                            <Badge className={
                                                driver.activeStatus === 'ONLINE' ? 'bg-green-500/20 text-green-400' :
                                                driver.activeStatus === 'OFFLINE' ? 'bg-gray-500/20 text-gray-400' :
                                                'bg-yellow-500/20 text-yellow-400'
                                            }>
                                                {driver.activeStatus}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Account Created</p>
                                            <p className="font-medium">{new Date(driver.createdAt).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Updated</p>
                                            <p className="font-medium">{new Date(driver.updatedAt).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Verification Status</p>
                                            <Badge variant={driver.isVerified ? 'default' : 'secondary'} className={
                                                driver.isVerified ? 'bg-blue-500/20 text-blue-400' : ''
                                            }>
                                                {driver.isVerified ? 'Verified' : 'Not Verified'}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Terms Accepted</p>
                                            <Badge variant={driver.termsAccepted ? 'default' : 'secondary'}>
                                                {driver.termsAccepted ? 'Yes' : 'No'}
                                            </Badge>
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
                                    Driver Documents
                                </CardTitle>
                                <CardDescription>
                                    Uploaded documents and verification status
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {driver.documents?.length > 0 ? (
                                        driver.documents.map((doc, index) => (
                                            <div key={index} className="flex items-center justify-between p-4 glass-card rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <FileText className="w-5 h-5 text-muted-foreground" />
                                                    <div>
                                                        <p className="font-medium">{doc.documentType}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                                                        </p>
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

                    <TabsContent value="activity">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="w-5 h-5" />
                                    Activity Log
                                </CardTitle>
                                <CardDescription>
                                    Recent account activities and changes
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5 text-green-500" />
                                            </div>
                                            <div className="w-px h-full bg-border flex-1 my-2" />
                                        </div>
                                        <div className="flex-1 glass-card p-4 rounded-lg">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="font-semibold">Account Created</h4>
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(driver.createdAt).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Driver account was created with ID: {driver.userId}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-blue-500" />
                                            </div>
                                        </div>
                                        <div className="flex-1 glass-card p-4 rounded-lg">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="font-semibold">Profile Updated</h4>
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(driver.updatedAt).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Driver profile information was last updated
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="settings">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Account Settings</CardTitle>
                                <CardDescription>
                                    Manage driver account settings and permissions
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="glass-card p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Account Status</h4>
                                            <p className="text-sm text-muted-foreground mb-4">
                                                Current account status and activity
                                            </p>
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center">
                                                    <span>Status:</span>
                                                    <Badge className={
                                                        driver.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                        driver.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                                        'bg-red-500/20 text-red-400'
                                                    }>
                                                        {driver.status}
                                                    </Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Active:</span>
                                                    <Badge className={
                                                        driver.activeStatus === 'ONLINE' ? 'bg-green-500/20 text-green-400' :
                                                        'bg-gray-500/20 text-gray-400'
                                                    }>
                                                        {driver.activeStatus}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="glass-card p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Verification</h4>
                                            <p className="text-sm text-muted-foreground mb-4">
                                                Identity verification status
                                            </p>
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center">
                                                    <span>Verified:</span>
                                                    <Badge variant={driver.isVerified ? 'default' : 'secondary'} className={
                                                        driver.isVerified ? 'bg-blue-500/20 text-blue-400' : ''
                                                    }>
                                                        {driver.isVerified ? 'Verified' : 'Pending'}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="glass-card p-4 rounded-lg">
                                        <h4 className="font-semibold mb-2">Quick Actions</h4>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            Common administrative actions for this driver
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            <Button variant="outline" size="sm">
                                                Edit Profile
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(driver.accountId, driver.status === 'ACTIVE' ? 'DEACTIVE' : 'ACTIVE')}
                                            >
                                                {driver.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(driver.accountId, 'BLOCKED')}
                                                disabled={driver.status === 'BLOCKED'}
                                            >
                                                Block Driver
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(driver.accountId, 'SUSPENDED')}
                                                disabled={driver.status === 'SUSPENDED'}
                                            >
                                                Suspend Driver
                                            </Button>
                                            <Button 
                                                variant="destructive" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(driver.accountId, 'DELETED')}
                                                disabled={driver.status === 'DELETED'}
                                            >
                                                Delete Driver
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </DashboardLayout>
    );
};

export default DriverDetail;