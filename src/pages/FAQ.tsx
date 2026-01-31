import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Plus, Search, GripVertical, Eye, Edit, Trash2, HelpCircle, MoreVertical } from "lucide-react";
import { toast } from "sonner";
import { useFaqCategories } from "@/hooks/useFaqCategories";
import { useFaqs } from "@/hooks/useFaqs";
import type { FaqCategory } from "@/store/slices/faq-categories/types";
import type { Faq } from "@/store/slices/faq/types";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  status: "Published" | "Draft";
}

interface Category {
  id: string;
  name: string;
  description: string;
  faqCount: number;
}

const FAQ = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);
  const [editingCategory, setEditingCategory] = useState<FaqCategory | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [faqToDelete, setFaqToDelete] = useState<Faq | null>(null);
  const [filters, setFilters] = useState({
    search: "",
    categoryId: "all",
    status: "all"
  });
  
  const { categories, loading: categoriesLoading, getCategories, createNewCategory, updateExistingCategory, updateStatus } = useFaqCategories();
  const { faqs, loading: faqsLoading, getFaqs, createNewFaq, updateExistingFaq, updateStatus: updateFaqStatus, softDelete, hardDelete, pagination } = useFaqs();


  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    categoryId: "",
  });

  useEffect(() => {
    getCategories({ offset: 0, limit: 10 });
    const apiFilters = {
      ...filters,
      categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
      status: filters.status === 'all' ? '' : filters.status
    };
    getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
  }, [filters, currentPage]);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    order: "",
  });

  const handleSaveFAQ = async () => {
    setIsLoading(true);
    try {
      if (editingFAQ) {
        await updateExistingFaq({
          id: editingFAQ.id,
          question: formData.question,
          answer: formData.answer,
          categoryId: formData.categoryId,
        });
        toast.success("FAQ updated successfully");
      } else {
        await createNewFaq({
          question: formData.question,
          answer: formData.answer,
          categoryId: formData.categoryId,
        });
        toast.success("FAQ created successfully");
      }
      setIsDialogOpen(false);
      setEditingFAQ(null);
      setFormData({ question: "", answer: "", categoryId: "" });
      const apiFilters = {
        ...filters,
        categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
        status: filters.status === 'all' ? '' : filters.status
      };
      getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to save FAQ");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCategory = async () => {
    setIsLoading(true);
    try {
      if (editingCategory) {
        await updateExistingCategory({
          id: editingCategory.id,
          name: categoryForm.name,
          description: categoryForm.description,
          order: parseInt(categoryForm.order) || 0,
        });
        toast.success("Category updated successfully");
      } else {
        await createNewCategory({
          name: categoryForm.name,
          description: categoryForm.description,
          order: parseInt(categoryForm.order) || 0,
        });
        toast.success("Category created successfully");
      }
      setIsCategoryDialogOpen(false);
      setEditingCategory(null);
      setCategoryForm({ name: "", description: "", order: "" });
      getCategories({ offset: 0, limit: 10 });
    } catch (error) {
      toast.error("Failed to save category");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (faq: Faq) => {
    setIsLoading(true);
    try {
      updateFaqStatus({ id: faq.id, status: 'DELETED' });
      toast.success("FAQ deleted successfully");
      const apiFilters = {
        ...filters,
        categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
        status: filters.status === 'all' ? '' : filters.status
      };
      getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to delete FAQ");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSoftDelete = async (faq: Faq) => {
    setIsLoading(true);
    try {
      await softDelete(faq.id);
      toast.success("FAQ soft deleted successfully");
      const apiFilters = {
        ...filters,
        categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
        status: filters.status === 'all' ? '' : filters.status
      };
      getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to soft delete FAQ");
    } finally {
      setIsLoading(false);
    }
  };

  const handleHardDelete = async (faq: Faq) => {
    setFaqToDelete(faq);
    setDeleteConfirmOpen(true);
  };

  const confirmHardDelete = async () => {
    if (faqToDelete) {
      setIsLoading(true);
      try {
        await hardDelete(faqToDelete.id);
        toast.success("FAQ permanently deleted");
        const apiFilters = {
          ...filters,
          categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
          status: filters.status === 'all' ? '' : filters.status
        };
        getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
      } catch (error) {
        toast.error("Failed to permanently delete FAQ");
      } finally {
        setIsLoading(false);
        setDeleteConfirmOpen(false);
        setFaqToDelete(null);
      }
    }
  };

  const handleDragStart = (e: React.DragEvent, item: any, type: 'faq' | 'category') => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ item, type }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetItem: any, type: 'faq' | 'category') => {
    e.preventDefault();
    const dragData = JSON.parse(e.dataTransfer.getData('text/plain'));
    const sourceItem = dragData.item;
    
    if (dragData.type !== type || sourceItem.id === targetItem.id) return;
    
    setIsLoading(true);
    try {
      const sourceOrder = sourceItem.order || 0;
      const targetOrder = targetItem.order || 0;
      
      if (type === 'faq') {
        // Swap FAQ orders
        await updateExistingFaq({
          id: sourceItem.id,
          question: sourceItem.question,
          answer: sourceItem.answer,
          categoryId: sourceItem.categoryId,
          order: targetOrder,
        });
        await updateExistingFaq({
          id: targetItem.id,
          question: targetItem.question,
          answer: targetItem.answer,
          categoryId: targetItem.categoryId,
          order: sourceOrder,
        });
        toast.success("FAQ order updated successfully");
      } else {
        // Swap Category orders
        await updateExistingCategory({
          id: sourceItem.id,
          name: sourceItem.name,
          description: sourceItem.description,
          order: targetOrder,
        });
        await updateExistingCategory({
          id: targetItem.id,
          name: targetItem.name,
          description: targetItem.description,
          order: sourceOrder,
        });
        toast.success("Category order updated successfully");
      }
      
      // Refresh data
      if (type === 'faq') {
        const apiFilters = {
          ...filters,
          categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
          status: filters.status === 'all' ? '' : filters.status
        };
        getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
      } else {
        getCategories({ offset: 0, limit: 10 });
      }
    } catch (error) {
      toast.error(`Failed to update ${type} order`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (faq: Faq, newStatus: 'ACTIVE' | 'DEACTIVE' | 'PENDING') => {
    setIsLoading(true);
    try {
      await updateFaqStatus({ id: faq.id, status: newStatus });
      toast.success(`FAQ status changed to ${newStatus.toLowerCase()}`);
      const apiFilters = {
        ...filters,
        categoryId: filters.categoryId === 'all' ? '' : filters.categoryId,
        status: filters.status === 'all' ? '' : filters.status
      };
      getFaqs({ offset: (currentPage - 1) * pageSize, limit: pageSize, ...apiFilters });
    } catch (error) {
      toast.error("Failed to update FAQ status");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (faq: Faq) => {
    setEditingFAQ(faq);
    setFormData({
      question: faq.question,
      answer: faq.answer,
      categoryId: faq.categoryId,
    });
    setIsDialogOpen(true);
  };

  const handleEditCategory = (category: FaqCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description,
      order: category.order?.toString() || "",
    });
    setIsCategoryDialogOpen(true);
  };

  const faqColumns = [
    {
      key: "drag",
      label: "",
      render: (value: any, row: Faq) => (
        <div 
          draggable
          onDragStart={(e) => handleDragStart(e, row, 'faq')}
          className="cursor-move p-1 hover:bg-accent rounded"
        >
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
      )
    },
    { key: "question", label: "Question" },
    { 
      key: "answer", 
      label: "Answer",
      render: (value: string) => (
        <div className="max-w-xs truncate" title={value}>
          {value}
        </div>
      )
    },
    { 
      key: "category", 
      label: "Category",
      render: (value: any, row: Faq) => <Badge variant="outline">{row.category?.name || 'No Category'}</Badge>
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
      render: (value: any, row: Faq) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card">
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
            <DropdownMenuItem onClick={() => handleSoftDelete(row)} className="text-orange-600">
              <Trash2 className="w-4 h-4 mr-2" />
              Soft Delete
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleHardDelete(row)} className="text-red-600">
              <Trash2 className="w-4 h-4 mr-2" />
              Hard Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  ];

  const categoryColumns = [
    {
      key: "drag",
      label: "",
      render: (value: any, row: FaqCategory) => (
        <div 
          draggable
          onDragStart={(e) => handleDragStart(e, row, 'category')}
          className="cursor-move p-1 hover:bg-accent rounded"
        >
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
      )
    },
    { key: "name", label: "Name" },
    { key: "description", label: "Description" },
    { 
      key: "faqCount", 
      label: "FAQ Count",
      render: (value: number) => <Badge>{value}</Badge>
    },
    {
      key: "actions",
      label: "Actions",
      render: (value: any, row: FaqCategory) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card">
            <DropdownMenuItem onClick={() => handleEditCategory(row)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  ];

  return (
    <DashboardLayout>
      <LoadingOverlay isLoading={isLoading} message="Saving..." />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <HelpCircle className="w-8 h-8 text-primary" />
              FAQ Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage frequently asked questions and categories
            </p>
          </div>
        </div>

        <Tabs defaultValue="faqs" className="space-y-6">
          <TabsList className="glass-card">
            <TabsTrigger value="faqs">FAQ Items</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="faqs" className="space-y-4">
            <div className="flex gap-4 items-center mb-4">
              <div className="flex-1">
                <Input
                  placeholder="Search FAQs..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="glass-card"
                />
              </div>
              <Select value={filters.categoryId} onValueChange={(value) => setFilters({ ...filters, categoryId: value === 'all' ? '' : value })}>
                <SelectTrigger className="w-48 glass-card">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="glass-card">
                  <SelectItem value="all">All Categories</SelectItem>
                  {Array.isArray(categories) && categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value === 'all' ? '' : value })}>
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
                {Array.isArray(faqs) ? faqs.length : 0} FAQs total
              </div>
              <Button onClick={() => {
                setEditingFAQ(null);
                setFormData({ question: "", answer: "", categoryId: "" });
                setIsDialogOpen(true);
              }} className="gap-2">
                <Plus className="w-4 h-4" />
                Add FAQ
              </Button>
            </div>

            <div className="glass-card">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-3 text-sm font-medium"></th>
                    <th className="text-left p-3 text-sm font-medium">Question</th>
                    <th className="text-left p-3 text-sm font-medium">Answer</th>
                    <th className="text-left p-3 text-sm font-medium">Category</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(faqs) && faqs.map((faq) => (
                    <tr 
                      key={faq.id}
                      className="border-b border-white/5 hover:bg-white/5"
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, faq, 'faq')}
                    >
                      <td className="p-3">
                        <div 
                          draggable
                          onDragStart={(e) => handleDragStart(e, faq, 'faq')}
                          className="cursor-move p-1 hover:bg-accent rounded"
                        >
                          <GripVertical className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </td>
                      <td className="p-3 text-sm">{faq.question}</td>
                      <td className="p-3 text-sm">
                        <div className="max-w-xs truncate" title={faq.answer}>
                          {faq.answer}
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-xs">{faq.category?.name || 'No Category'}</Badge>
                      </td>
                      <td className="p-3">
                        <Badge variant={faq.status === "ACTIVE" ? "default" : "secondary"} className="text-xs">{faq.status}</Badge>
                      </td>
                      <td className="p-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass-card">
                            <DropdownMenuItem onClick={() => handleEdit(faq)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenu>
                              <DropdownMenuTrigger className="flex items-center w-full px-2 py-1.5 text-sm hover:bg-accent rounded-sm">
                                <Eye className="w-4 h-4 mr-2" />
                                Change Status
                              </DropdownMenuTrigger>
                              <DropdownMenuContent side="left" className="glass-card">
                                <DropdownMenuItem onClick={() => handleStatusChange(faq, 'ACTIVE')}>
                                  ACTIVE
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(faq, 'DEACTIVE')}>
                                  DEACTIVE
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(faq, 'PENDING')}>
                                  PENDING
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                            <DropdownMenuItem onClick={() => handleSoftDelete(faq)} className="text-orange-600">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Soft Delete
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleHardDelete(faq)} className="text-red-600">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Hard Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total)} of {pagination.total} FAQs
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
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                {Array.isArray(categories) ? categories.length : 0} categories total
              </div>
              <Button onClick={() => {
                setEditingCategory(null);
                setCategoryForm({ name: "", description: "", order: "" });
                setIsCategoryDialogOpen(true);
              }} className="gap-2">
                <Plus className="w-4 h-4" />
                Add Category
              </Button>
            </div>

            <div className="glass-card">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-3 text-sm font-medium"></th>
                    <th className="text-left p-3 text-sm font-medium">Name</th>
                    <th className="text-left p-3 text-sm font-medium">Description</th>
                    <th className="text-left p-3 text-sm font-medium">FAQ Count</th>
                    <th className="text-left p-3 text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(categories) && categories.map((category) => (
                    <tr 
                      key={category.id}
                      className="border-b border-white/5 hover:bg-white/5"
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, category, 'category')}
                    >
                      <td className="p-3">
                        <div 
                          draggable
                          onDragStart={(e) => handleDragStart(e, category, 'category')}
                          className="cursor-move p-1 hover:bg-accent rounded"
                        >
                          <GripVertical className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </td>
                      <td className="p-3 text-sm font-medium">{category.name}</td>
                      <td className="p-3 text-sm text-muted-foreground">{category.description}</td>
                      <td className="p-3">
                        <Badge className="text-xs">{category.faqCount || 0}</Badge>
                      </td>
                      <td className="p-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass-card">
                            <DropdownMenuItem onClick={() => handleEditCategory(category)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>

        {/* FAQ Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="glass-card max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingFAQ ? "Edit FAQ" : "Add New FAQ"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Question</Label>
                <Input
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder="Enter the question"
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Answer</Label>
                <Textarea
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  placeholder="Enter the answer (supports rich text)"
                  rows={6}
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={formData.categoryId} onValueChange={(value) => setFormData({ ...formData, categoryId: value })}>
                  <SelectTrigger className="glass-card">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    {Array.isArray(categories) && categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveFAQ}>Save FAQ</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Category Dialog */}
        <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
          <DialogContent className="glass-card">
            <DialogHeader>
              <DialogTitle>{editingCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Category Name</Label>
                <Input
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g., Booking, Payments"
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  placeholder="Brief description of this category"
                  rows={3}
                  className="glass-card"
                />
              </div>
              <div className="space-y-2">
                <Label>Order</Label>
                <Input
                  type="number"
                  value={categoryForm.order}
                  onChange={(e) => setCategoryForm({ ...categoryForm, order: e.target.value })}
                  placeholder="0"
                  className="glass-card"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setIsCategoryDialogOpen(false);
                setEditingCategory(null);
                setCategoryForm({ name: "", description: "", order: "" });
              }}>Cancel</Button>
              <Button onClick={handleSaveCategory} disabled={categoriesLoading}>
                {categoriesLoading ? "Saving..." : editingCategory ? "Update Category" : "Save Category"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
          <DialogContent className="glass-card">
            <DialogHeader>
              <DialogTitle>Confirm Hard Delete</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p>Are you sure you want to permanently delete this FAQ?</p>
              <p className="text-sm text-muted-foreground mt-2">
                <strong>Question:</strong> {faqToDelete?.question}
              </p>
              <p className="text-red-600 text-sm mt-2">This action cannot be undone.</p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
              <Button variant="destructive" onClick={confirmHardDelete}>Delete Permanently</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default FAQ;