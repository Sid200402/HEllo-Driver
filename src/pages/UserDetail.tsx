import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUsers } from "@/hooks/useUsers";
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
    User as UserIcon
} from "lucide-react";

const UserDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { toast } = useToast();
    const { selectedUser, loading, getUserById, clearSelected, updateStatus } = useUsers();

    const handleStatusUpdate = async (accountid: string, status: string) => {
        try {
            await updateStatus({ accountid, status: status as any });
            toast({
                title: "Status Updated",
                description: `User status has been updated to ${status}`,
            });
            // Refresh user data
            if (id) {
                getUserById(id);
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update user status",
                variant: "destructive",
            });
        }
    };

    useEffect(() => {
        if (id) {
            console.log('Fetching user with ID:', id);
            getUserById(id).catch((error) => {
                console.error('Failed to fetch user:', error);
                toast({
                    title: "Error",
                    description: "Failed to load user details",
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

    if (!selectedUser && !loading) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <UserIcon className="w-16 h-16 text-muted-foreground" />
                    <h2 className="text-xl font-semibold">User not found</h2>
                    <p className="text-muted-foreground">User ID: {id}</p>
                    <Button onClick={() => navigate("/dashboard/users")}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Users
                    </Button>
                </div>
            </DashboardLayout>
        );
    }

    const user = selectedUser;
    const fullName = `${user.firstname} ${user.lastname}`.trim();
    const initials = `${user.firstname?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase();

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard/users")}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold metallic-text">User Profile</h1>
                        <p className="text-muted-foreground">Complete user information and account details</p>
                    </div>
                </div>

                {/* User Info Card */}
                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="w-24 h-24">
                                    <AvatarImage src={user.profilepicture || ''} />
                                    <AvatarFallback className="text-2xl bg-gradient-to-br from-primary/50 to-primary/20">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="text-2xl font-bold">{fullName}</h2>
                                    <p className="text-muted-foreground">ID: {user.userid}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="default" className={
                                            user.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                            user.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                            'bg-red-500/20 text-red-400'
                                        }>
                                            {user.status}
                                        </Badge>
                                        {user.isverified && (
                                            <Badge variant="outline" className="border-blue-500/50 text-blue-400">
                                                Verified
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Phone className="w-4 h-4" />
                                        <span className="text-xs">Phone</span>
                                    </div>
                                    <p className="font-medium">{user.phone}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Mail className="w-4 h-4" />
                                        <span className="text-xs">Email</span>
                                    </div>
                                    <p className="font-medium text-sm truncate">{user.email || 'Not provided'}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Users className="w-4 h-4" />
                                        <span className="text-xs">Role</span>
                                    </div>
                                    <p className="font-medium">{user.roles}</p>
                                </div>
                                <div className="glass-card p-4 rounded-lg">
                                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-xs">Joined</span>
                                    </div>
                                    <p className="font-medium">{new Date(user.createdat).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Account Status</p>
                            <p className="text-2xl font-bold">{user.status}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                {user.isactive ? 'Active' : 'Inactive'}
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Gender</p>
                            <p className="text-2xl font-bold">{user.gender || 'Not specified'}</p>
                            <p className="text-xs text-muted-foreground mt-1">Profile info</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card shine-effect">
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Last Updated</p>
                            <p className="text-2xl font-bold text-purple-500">
                                {new Date(user.updatedat).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">Profile modified</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs Content */}
                <Tabs defaultValue="details">
                    <TabsList className="glass-card">
                        <TabsTrigger value="details">Personal Details</TabsTrigger>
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
                                            <p className="font-medium">{user.firstname}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Name</p>
                                            <p className="font-medium">{user.lastname}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Middle Name</p>
                                            <p className="font-medium">{user.middlename || 'Not provided'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Gender</p>
                                            <p className="font-medium">{user.gender || 'Not specified'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Date of Birth</p>
                                            <p className="font-medium">
                                                {user.dateofbirth ? new Date(user.dateofbirth).toLocaleDateString() : 'Not provided'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Phone</p>
                                            <p className="font-medium">{user.phone}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="font-medium">{user.email || 'Not provided'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Address</p>
                                            <p className="font-medium">{user.address || 'Not provided'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-sm text-muted-foreground">Bio</p>
                                            <p className="font-medium">{user.bio || 'No bio available'}</p>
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
                                            <p className="text-sm text-muted-foreground">User ID</p>
                                            <p className="font-medium">{user.userid}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Login ID</p>
                                            <p className="font-medium">{user.loginid}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Role</p>
                                            <p className="font-medium">{user.roles}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Status</p>
                                            <Badge className={
                                                user.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                user.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                                'bg-red-500/20 text-red-400'
                                            }>
                                                {user.status}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Account Created</p>
                                            <p className="font-medium">{new Date(user.createdat).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Last Updated</p>
                                            <p className="font-medium">{new Date(user.updatedat).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Verification Status</p>
                                            <Badge variant={user.isverified ? 'default' : 'secondary'} className={
                                                user.isverified ? 'bg-blue-500/20 text-blue-400' : ''
                                            }>
                                                {user.isverified ? 'Verified' : 'Not Verified'}
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Active Status</p>
                                            <Badge variant={user.isactive ? 'default' : 'secondary'} className={
                                                user.isactive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                                            }>
                                                {user.isactive ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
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
                                                    {new Date(user.createdat).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                User account was created with ID: {user.userid}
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
                                                    {new Date(user.updatedat).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                User profile information was last updated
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
                                    Manage user account settings and permissions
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
                                                        user.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                                                        user.status === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
                                                        'bg-red-500/20 text-red-400'
                                                    }>
                                                        {user.status}
                                                    </Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Active:</span>
                                                    <Badge variant={user.isactive ? 'default' : 'secondary'}>
                                                        {user.isactive ? 'Yes' : 'No'}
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
                                                    <Badge variant={user.isverified ? 'default' : 'secondary'} className={
                                                        user.isverified ? 'bg-blue-500/20 text-blue-400' : ''
                                                    }>
                                                        {user.isverified ? 'Verified' : 'Pending'}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="glass-card p-4 rounded-lg">
                                        <h4 className="font-semibold mb-2">Quick Actions</h4>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            Common administrative actions for this user
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            <Button variant="outline" size="sm">
                                                Edit Profile
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(user.id, user.status === 'ACTIVE' ? 'DEACTIVE' : 'ACTIVE')}
                                            >
                                                {user.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(user.id, 'BLOCKED')}
                                                disabled={user.status === 'BLOCKED'}
                                            >
                                                Block User
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(user.id, 'SUSPENDED')}
                                                disabled={user.status === 'SUSPENDED'}
                                            >
                                                Suspend User
                                            </Button>
                                            <Button 
                                                variant="destructive" 
                                                size="sm"
                                                onClick={() => handleStatusUpdate(user.id, 'DELETED')}
                                                disabled={user.status === 'DELETED'}
                                            >
                                                Delete User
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

export default UserDetail;