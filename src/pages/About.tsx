import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Plus, Info, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import { toast } from "sonner";
import { usePages } from "@/hooks/usePages";
import type { Page, PageType } from "@/store/slices/pages/types";

const About = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewingPage, setViewingPage] = useState<Page | null>(null);
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    pageType: "all"
  });

  const { pages, loading, pagination, getPages, createNewPage, updateExistingPage, updateStatus, deleteSinglePage } = usePages();

  const [formData, setFormData] = useState({
    title: "",
    pageType: "ABOUT_US" as PageType,
    description: "",
    content: "",
    status: "PENDING" as 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING'
  });

  useEffect(() => {
    const apiFilters = {
      ...filters,
      status: filters.status === 'all' ? '' : filters.status,
      pageType: filters.pageType === 'all' ? undefined : filters.pageType as PageType
    };
    getPages({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
  }, [filters, currentPage]);

  const handleSavePage = async () => {
    setIsLoading(true);
    try {
      if (editingPage) {
        await updateExistingPage({
          id: editingPage.id,
          ...formData,
        });
        toast.success("Page updated successfully");
      } else {
        await createNewPage(formData);
        toast.success("Page created successfully");
      }
      setIsDialogOpen(false);
      setEditingPage(null);
      setFormData({
        title: "",
        pageType: "ABOUT_US" as PageType,
        description: "",
        content: "",
        status: "PENDING" as 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING'
      });
      const apiFilters = {
        ...filters,
        status: filters.status === 'all' ? '' : filters.status,
        pageType: filters.pageType === 'all' ? undefined : filters.pageType as PageType
      };
      getPages({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to save page");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (page: Page) => {
    setEditingPage(page);
    setFormData({
      title: page.title,
      pageType: page.pageType,
      description: page.description || "",
      content: page.content,
      status: page.status
    });
    setIsDialogOpen(true);
  };

  const handleStatusChange = async (page: Page, newStatus: 'ACTIVE' | 'DEACTIVE' | 'PENDING') => {
    setIsLoading(true);
    try {
      await updateStatus({ id: page.id, status: newStatus });
      toast.success(`Page status changed to ${newStatus.toLowerCase()}`);
      const apiFilters = {
        ...filters,
        status: filters.status === 'all' ? '' : filters.status,
        pageType: filters.pageType === 'all' ? undefined : filters.pageType as PageType
      };
      getPages({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to update page status");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (page: Page) => {
    if (window.confirm('Are you sure you want to delete this page?')) {
      setIsLoading(true);
      try {
        await deleteSinglePage(page.id);
        toast.success("Page deleted successfully");
        const apiFilters = {
          ...filters,
          status: filters.status === 'all' ? '' : filters.status,
          pageType: filters.pageType === 'all' ? undefined : filters.pageType as PageType
        };
        getPages({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
      } catch (error) {
        toast.error("Failed to delete page");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const pageColumns = [
    { key: "title", label: "Title" },
    { 
      key: "pageType", 
      label: "Type",
      render: (value: string) => <Badge variant="outline">{value.replace('_', ' ')}</Badge>
    },
    { 
      key: "slug", 
      label: "Slug",
      render: (value: string) => <code className="text-xs bg-muted px-1 rounded">{value}</code>
    },
    { 
      key: "description", 
      label: "Description",
      render: (value: string) => (
        <div className="max-w-xs truncate" title={value}>
          {value || 'N/A'}
        </div>
      )
    },
    { 
      key: "status", 
      label: "Status",
      render: (value: string) => (
        <Badge variant={value === "ACTIVE" ? "default" : "secondary"}>{value}</Badge>
      )
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, row: Page) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card">
            <DropdownMenuItem onClick={() => {
              setViewingPage(row);
              setViewDialogOpen(true);
            }}>
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleEdit(row)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center w-full px-2 py-1.5 text-sm hover:bg-accent rounded-sm">
                <Eye className="w-4 h-4 mr-2" />
                Change Status
              </DropdownMenuTrigger>
              <DropdownMenuContent side="left" className="glass-card">
                <DropdownMenuItem onClick={() => handleStatusChange(row, 'ACTIVE')}>
                  ACTIVE
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(row, 'DEACTIVE')}>
                  DEACTIVE
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange(row, 'PENDING')}>
                  PENDING
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenuItem onClick={() => handleDelete(row)} className="text-red-600">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  ];

  const pageTypes = [
    'ABOUT_US', 'CONTACT_US', 'TERMS_CONDITIONS', 'PRIVACY_POLICY', 'REFUND_POLICY',
    'SHIPPING_POLICY', 'FAQ', 'HELP', 'SUPPORT', 'CAREERS', 'PRESS', 'BLOG',
    'NEWS', 'EVENTS', 'GALLERY', 'TESTIMONIALS', 'SERVICES', 'PRODUCTS',
    'PRICING', 'FEATURES', 'SECURITY', 'DISCLAIMER', 'COOKIE_POLICY',
    'ACCESSIBILITY', 'SITEMAP', 'CUSTOM'
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Saving..." />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <Info className="w-8 h-8 text-primary" />
              Pages Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage website pages and content
            </p>
          </div>
          <Button onClick={() => {
            setEditingPage(null);
            setFormData({
              title: "",
              pageType: "ABOUT_US" as PageType,
              description: "",
              content: "",
              status: "PENDING" as 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING'
            });
            setIsDialogOpen(true);
          }} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Page
          </Button>
        </div>

        <div className="flex gap-4 items-center mb-4">
          <div className="flex-1">
            <Input
              placeholder="Search pages..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="glass-card"
            />
          </div>
          <Select value={filters.pageType} onValueChange={(value) => setFilters({ ...filters, pageType: value })}>
            <SelectTrigger className="w-48 glass-card">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">All Types</SelectItem>
              {pageTypes.map(type => (
                <SelectItem key={type} value={type}>{type.replace('_', ' ')}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
            <SelectTrigger className="w-32 glass-card">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="ACTIVE">ACTIVE</SelectItem>
              <SelectItem value="DEACTIVE">DEACTIVE</SelectItem>
              <SelectItem value="PENDING">PENDING</SelectItem>
              <SelectItem value="DELETED">DELETED</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {Array.isArray(pages) ? pages.length : 0} pages total
          </div>
        </div>

        <DataTable
          columns={pageColumns}
          data={Array.isArray(pages) ? pages : []}
          loading={loading}
          searchPlaceholder=""
        />

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total)} of {pagination.total} pages
          </p>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === pagination.totalPages}
            >
              Next
            </Button>
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="glass-card max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>{editingPage ? "Edit Page" : "Add New Page"}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Page title"
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Page Type</Label>
                <Select value={formData.pageType} onValueChange={(value) => setFormData({ ...formData, pageType: value as PageType })}>
                  <SelectTrigger className="glass-card">
                    <SelectValue placeholder="Select page type" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    {pageTypes.map(type => (
                      <SelectItem key={type} value={type}>{type.replace('_', ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as 'ACTIVE' | 'DEACTIVE' | 'DELETED' | 'PENDING' })}>
                  <SelectTrigger className="glass-card">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                    <SelectItem value="DEACTIVE">DEACTIVE</SelectItem>
                    <SelectItem value="PENDING">PENDING</SelectItem>
                    <SelectItem value="DELETED">DELETED</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description (Optional)</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Page description"
                  rows={3}
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Page content (HTML supported)"
                  rows={8}
                  className="glass-card"
                />
              </div>
            </div>
            <DialogFooter className="flex-shrink-0">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSavePage}>Save Page</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Details Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="glass-card max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>Page Details - {viewingPage?.title}</DialogTitle>
            </DialogHeader>
            {viewingPage && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Title</Label>
                    <p className="mt-1 p-2 bg-muted rounded">{viewingPage.title}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Page Type</Label>
                    <p className="mt-1 p-2 bg-muted rounded">{viewingPage.pageType.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Slug</Label>
                    <p className="mt-1 p-2 bg-muted rounded font-mono text-sm">{viewingPage.slug}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Status</Label>
                    <div className="mt-1">
                      <Badge variant={viewingPage.status === "ACTIVE" ? "default" : "secondary"}>
                        {viewingPage.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Description</Label>
                  <p className="mt-1 p-3 bg-muted rounded">{viewingPage.description || 'No description'}</p>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Content</Label>
                  <div className="mt-1 p-3 bg-muted rounded">
                    <pre className="whitespace-pre-wrap text-sm">{viewingPage.content}</pre>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Created</Label>
                    <p className="mt-1 p-2 bg-muted rounded text-sm">{new Date(viewingPage.createdAt).toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Updated</Label>
                    <p className="mt-1 p-2 bg-muted rounded text-sm">{new Date(viewingPage.updatedAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter className="flex-shrink-0">
              <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default About;