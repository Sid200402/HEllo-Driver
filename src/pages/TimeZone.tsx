import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { DataTable } from "@/components/DataTable";
import { Clock, Plus, Globe, Settings } from "lucide-react";
import { useTimeZones } from "@/hooks/useTimeZones";
import { TimeZone } from "@/store/slices/time-zones/types";
import { useToast } from "@/hooks/use-toast";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";
import { CustomTimePicker } from "@/components/CustomTimePicker";

const TimeZonePage = () => {
  const { timeZones, loading, getTimeZones, createTimeZone, updateTimeZone, updateTimeZoneStatus } = useTimeZones();
  const { toast } = useToast();
  const { parameters, getGlobalParameters } = useGlobalParameters();
  
  useEffect(() => {
    console.log('Parameters updated:', parameters);
    getGlobalParameters(); // Always fetch to ensure we have latest
  }, []);
  
  const [showForm, setShowForm] = useState(false);
  const [selectedTimeZone, setSelectedTimeZone] = useState<TimeZone | null>(null);
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [statusDialogTimeZone, setStatusDialogTimeZone] = useState<TimeZone | null>(null);
  const [filterStatus, setFilterStatus] = useState('ACTIVE');
  
  const formatTimeForDisplay = (timeString: string) => {
    console.log('formatTimeForDisplay:', { timeString, parameters: parameters?.timeFormat });
    if (!timeString) return timeString;
    
    const [hours, minutes] = timeString.split(':');
    const hour24 = parseInt(hours);
    
    if (parameters?.timeFormat === '12-hour') {
      const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
      const ampm = hour24 >= 12 ? 'PM' : 'AM';
      const result = `${hour12}:${minutes} ${ampm}`;
      console.log('12-hour format result:', result);
      return result;
    }
    
    console.log('24-hour format result:', `${hours}:${minutes}`);
    return `${hours}:${minutes}`;
  };

  const formatTimeForInput = (timeString: string) => {
    if (!timeString) return '';
    return timeString.slice(0, 5); // Always return HH:mm for input
  };

  const [formData, setFormData] = useState({
    name: '',
    timezone: '',
    workingHoursStart: '',
    workingHoursEnd: '',
    description: '',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE'
  });

  useEffect(() => {
    console.log('TimeZones data:', timeZones);
    getTimeZones({ status: filterStatus });
  }, [filterStatus, parameters]); // Re-fetch when parameters change

  const handleSave = async () => {
    try {
      if (selectedTimeZone) {
        await updateTimeZone(selectedTimeZone.id, formData);
        toast({ title: "Success", description: "Time zone updated successfully" });
      } else {
        await createTimeZone(formData);
        toast({ title: "Success", description: "Time zone created successfully" });
      }
      setShowForm(false);
      setSelectedTimeZone(null);
      setFormData({ name: '', timezone: '', workingHoursStart: '', workingHoursEnd: '', description: '', status: 'ACTIVE' });
      getTimeZones({ status: filterStatus });
    } catch (error) {
      toast({ title: "Error", description: "Operation failed", variant: "destructive" });
    }
  };

  const handleEdit = (timeZone: TimeZone) => {
    setSelectedTimeZone(timeZone);
    setFormData({
      name: timeZone.name,
      timezone: timeZone.timezone,
      workingHoursStart: timeZone.workingHoursStart,
      workingHoursEnd: timeZone.workingHoursEnd,
      description: timeZone.description || '',
      status: timeZone.status
    });
    setShowForm(true);
  };

  const handleStatusToggle = (timeZone: TimeZone) => {
    setStatusDialogTimeZone(timeZone);
    setShowStatusDialog(true);
  };

  const confirmStatusUpdate = async () => {
    if (!statusDialogTimeZone) return;
    
    try {
      const newStatus = statusDialogTimeZone.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await updateTimeZoneStatus(statusDialogTimeZone.id, newStatus);
      toast({ title: "Success", description: "Time zone status updated successfully" });
      setShowStatusDialog(false);
      setStatusDialogTimeZone(null);
      getTimeZones({ status: filterStatus });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    }
  };

  const timeZoneColumns = [
    { key: "name", label: "Name" },
    { key: "timezone", label: "Timezone" },
    { 
      key: "workingHours", 
      label: "Working Hours",
      render: (value: any, row: TimeZone) => `${formatTimeForDisplay(row.workingHoursStart)} - ${formatTimeForDisplay(row.workingHoursEnd)}`
    },
    { key: "description", label: "Description", render: (value: string) => value || 'N/A' },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "ACTIVE" ? "default" : "secondary"}>
          {value}
        </Badge>
      )
    }
  ];

  const commonTimezones = [
    'UTC', 'GMT', 'EST', 'CST', 'MST', 'PST', 'IST', 'JST', 'CET', 'BST'
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Clock className="w-8 h-8 text-primary" />
              Time Zone Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage time zones and working hours for your operations
            </p>
          </div>
          <Button onClick={() => {
            setSelectedTimeZone(null);
            setFormData({
              name: '',
              timezone: '',
              workingHoursStart: '',
              workingHoursEnd: '',
              description: '',
              status: 'ACTIVE'
            });
            setShowForm(true);
          }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Time Zone
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass-card p-6 shine-effect">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Time Zones</p>
                <p className="text-2xl font-bold">{Array.isArray(timeZones) ? timeZones.length : 0}</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-blue-400">
                <Globe className="w-6 h-6" />
              </div>
            </div>
          </Card>
          
          <Card className="glass-card p-6 shine-effect">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active Zones</p>
                <p className="text-2xl font-bold">{Array.isArray(timeZones) ? timeZones.filter(tz => tz.status === 'ACTIVE').length : 0}</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-green-400">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </Card>
          
          <Card className="glass-card p-6 shine-effect">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Inactive Zones</p>
                <p className="text-2xl font-bold">{Array.isArray(timeZones) ? timeZones.filter(tz => tz.status === 'INACTIVE').length : 0}</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-orange-400">
                <Settings className="w-6 h-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Data Table */}
        <DataTable
          columns={timeZoneColumns}
          data={Array.isArray(timeZones) ? timeZones : []}
          onEdit={handleEdit}
          onStatusToggle={handleStatusToggle}
          searchPlaceholder="Search time zones..."
          customFilters={
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32 glass-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                <SelectItem value="INACTIVE">INACTIVE</SelectItem>
              </SelectContent>
            </Select>
          }
        />

        {/* Form Dialog */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl glass-card">
            <DialogHeader>
              <DialogTitle>
                {selectedTimeZone ? 'Edit Time Zone' : 'Create Time Zone'}
              </DialogTitle>
              <DialogDescription>
                {selectedTimeZone ? 'Update time zone details' : 'Create a new time zone configuration'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Eastern Standard Time"
                  className="glass-card"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select value={formData.timezone} onValueChange={(value) => setFormData(prev => ({ ...prev, timezone: value }))}>
                  <SelectTrigger className="glass-card">
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonTimezones.map((tz) => (
                      <SelectItem key={tz} value={tz}>{tz}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Working Hours Start</Label>
                  <CustomTimePicker
                    value={formData.workingHoursStart}
                    onChange={(value) => setFormData(prev => ({ ...prev, workingHoursStart: value }))}
                    timeFormat={parameters?.timeFormat}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Working Hours End</Label>
                  <CustomTimePicker
                    value={formData.workingHoursEnd}
                    onChange={(value) => setFormData(prev => ({ ...prev, workingHoursEnd: value }))}
                    timeFormat={parameters?.timeFormat}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Optional description for this time zone"
                  className="glass-card"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value: 'ACTIVE' | 'INACTIVE') => setFormData(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger className="glass-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                    <SelectItem value="INACTIVE">INACTIVE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave} className="flex-1" disabled={loading}>
                  {selectedTimeZone ? 'Update Time Zone' : 'Create Time Zone'}
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Status Dialog */}
        <AlertDialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
          <AlertDialogContent className="glass-card">
            <AlertDialogHeader>
              <AlertDialogTitle>Update Time Zone Status</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to {statusDialogTimeZone?.status === 'ACTIVE' ? 'deactivate' : 'activate'} the time zone "{statusDialogTimeZone?.name}"?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmStatusUpdate} disabled={loading}>
                {statusDialogTimeZone?.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  );
};

export default TimeZonePage;