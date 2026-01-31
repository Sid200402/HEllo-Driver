import { DashboardLayout } from "@/components/DashboardLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Image as ImageIcon, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { useBanners } from "@/hooks/useBanners";
import { useBannerCategories } from "@/hooks/useBannerCategories";
import { FileUpload } from "@/components/FileUpload";
import { uploadFile } from "@/lib/api/upload";
import { useGlobalParameters } from "@/hooks/useGlobalParameters";

const Banners = () => {
  const { toast } = useToast();
  const { 
    banners, 
    loading: bannersLoading, 
    getBanners, 
    createBanner, 
    updateBanner, 
    updateBannerStatus 
  } = useBanners();
  
  const { 
    categories, 
    loading: categoriesLoading, 
    getCategories, 
    createCategory, 
    updateCategory, 
    updateCategoryStatus 
  } = useBannerCategories();

  const [activeTab, setActiveTab] = useState("categories");
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [editingBanner, setEditingBanner] = useState<any>(null);
  const { formatDateValue } = useGlobalParameters();

  // Form states
  const [categoryForm, setCategoryForm] = useState<{ title: string; status: "PENDING" | "ACTIVE" | "DEACTIVE" }>({ title: "", status: "PENDING" });
  const [bannerForm, setBannerForm] = useState<{ 
    title: string; 
    imageUrl: string; 
    categoryId: string; 
    status: "PENDING" | "ACTIVE" | "DEACTIVE" 
  }>({ 
    title: "", 
    imageUrl: "", 
    categoryId: "", 
    status: "PENDING" 
  });

  useEffect(() => {
    getBanners({ offset: 0, limit: 10 });
    getCategories({ offset: 0, limit: 10 });
  }, []);

  useEffect(() => {
    console.log('Categories state updated:', categories);
  }, [categories]);

  // Banner Categories Columns
  const categoryColumns = [
    { key: "title", label: "Title" },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
    { key: "createdAt", label: "Created At", render: (value: string) => formatDateValue(value) },
  ];

  // Banners Columns
  const bannerColumns = [
    { key: "title", label: "Title" },
    { 
      key: "imageUrl", 
      label: "Image",
      render: (value: string) => (
        <img src={value} alt="Banner" className="w-16 h-10 object-cover rounded" />
      )
    },
    { 
      key: "categoryId", 
      label: "Category",
      render: (value: string, row: any) => {
        // Use the populated category data if available
        if (row.category) {
          return row.category.title;
        }
        // Fallback to finding in categories array
        const category = Array.isArray(categories) ? categories.find(cat => cat.id === value) : null;
        return category?.title || "Unknown";
      }
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium
          ${value === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 
            value === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
            value === 'DEACTIVE' ? 'bg-gray-500/20 text-gray-400' :
            'bg-red-500/20 text-red-400'}
        `}>
          {value}
        </span>
      ),
    },
    { key: "createdAt", label: "Created At", render: (value: string) => formatDateValue(value) },
  ];

  // Category handlers
  const handleCreateCategory = async () => {
    try {
      await createCategory(categoryForm);
      toast({ title: "Success", description: "Category created successfully" });
      setIsCategoryDialogOpen(false);
      setCategoryForm({ title: "", status: "PENDING" });
      getCategories({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to create category", variant: "destructive" });
    }
  };

  const handleEditCategory = (category: any) => {
    setEditingCategory(category);
    setCategoryForm({ title: category.title || "", status: category.status || "PENDING" });
    setIsCategoryDialogOpen(true);
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory) return;
    try {
      await updateCategory(editingCategory.id, categoryForm);
      toast({ title: "Success", description: "Category updated successfully" });
      setIsCategoryDialogOpen(false);
      setEditingCategory(null);
      setCategoryForm({ title: "", status: "PENDING" });
      getCategories({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update category", variant: "destructive" });
    }
  };

  const handleCategoryStatusChange = async (category: any) => {
    const newStatus = category.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await updateCategoryStatus(category.id, newStatus as any);
      toast({ title: "Success", description: `Category ${newStatus.toLowerCase()}` });
      getCategories({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    }
  };

  // Banner handlers
  const handleCreateBanner = async () => {
    try {
      await createBanner(bannerForm);
      toast({ title: "Success", description: "Banner created successfully" });
      setIsBannerDialogOpen(false);
      setBannerForm({ title: "", imageUrl: "", categoryId: "", status: "PENDING" });
      getBanners({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to create banner", variant: "destructive" });
    }
  };

  const handleEditBanner = (banner: any) => {
    setEditingBanner(banner);
    setBannerForm({ 
      title: banner.title || "", 
      imageUrl: banner.imageUrl || "", 
      categoryId: banner.categoryId || "", 
      status: banner.status || "PENDING"
    });
    setIsBannerDialogOpen(true);
  };

  const handleUpdateBanner = async () => {
    if (!editingBanner) return;
    try {
      await updateBanner(editingBanner.id, bannerForm);
      toast({ title: "Success", description: "Banner updated successfully" });
      setIsBannerDialogOpen(false);
      setEditingBanner(null);
      setBannerForm({ title: "", imageUrl: "", categoryId: "", status: "PENDING" });
      getBanners({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update banner", variant: "destructive" });
    }
  };

  const handleBannerStatusChange = async (banner: any) => {
    const newStatus = banner.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await updateBannerStatus(banner.id, newStatus as any);
      toast({ title: "Success", description: `Banner ${newStatus.toLowerCase()}` });
      getBanners({ offset: 0, limit: 10 });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    }
  };

  const resetCategoryDialog = () => {
    setIsCategoryDialogOpen(false);
    setEditingCategory(null);
    setCategoryForm({ title: "", status: "PENDING" });
  };

  const resetBannerDialog = () => {
    setIsBannerDialogOpen(false);
    setEditingBanner(null);
    setBannerForm({ title: "", imageUrl: "", categoryId: "", status: "PENDING" });
  };

  const handleImageUpload = async (file: File) => {
    try {
      const result = await uploadFile(file);
      setBannerForm({ ...bannerForm, imageUrl: result.url });
      return {
        success: true,
        data: {
          url: result.url,
          fileName: result.fileName
        }
      };
    } catch (error) {
      throw new Error("Upload failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold metallic-text flex items-center gap-2">
              <ImageIcon className="w-8 h-8" />
              Banners Management
            </h1>
            <p className="text-muted-foreground mt-2">Manage banners and banner categories</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="banners">Banners</TabsTrigger>
            <TabsTrigger value="categories">Banner Categories</TabsTrigger>
          </TabsList>

          {/* Banners Tab */}
          <TabsContent value="banners" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Banners</h2>
              <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="metallic-gradient">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Banner
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingBanner ? "Edit Banner" : "Create Banner"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="banner-title">Title</Label>
                      <Input
                        id="banner-title"
                        value={bannerForm.title}
                        onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                        placeholder="Enter banner title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="banner-image">Banner Image</Label>
                      {bannerForm.imageUrl && (
                        <div className="mb-3">
                          <img src={bannerForm.imageUrl} alt="Current banner" className="w-32 h-20 object-cover rounded border" />
                        </div>
                      )}
                      <FileUpload
                        onUpload={handleImageUpload}
                        onFileUploaded={(url) => setBannerForm({ ...bannerForm, imageUrl: url })}
                        accept="image/*"
                        currentImage={bannerForm.imageUrl}
                        placeholder="No banner image chosen"
                        recommendedSize="Recommended: 1200x400px for best quality"
                      />
                    </div>
                    <div>
                      <Label htmlFor="banner-category">Category</Label>
                      <Select value={bannerForm.categoryId} onValueChange={(value) => setBannerForm({ ...bannerForm, categoryId: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.isArray(categories) && categories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="banner-status">Status</Label>
                      <Select value={bannerForm.status} onValueChange={(value) => setBannerForm({ ...bannerForm, status: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PENDING">Pending</SelectItem>
                          <SelectItem value="ACTIVE">Active</SelectItem>
                          <SelectItem value="INACTIVE">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={editingBanner ? handleUpdateBanner : handleCreateBanner} className="flex-1">
                        {editingBanner ? "Update" : "Create"}
                      </Button>
                      <Button variant="outline" onClick={resetBannerDialog} className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <DataTable
              columns={bannerColumns}
              data={banners}
              searchPlaceholder="Search banners..."
              onEdit={handleEditBanner}
              onDelete={handleBannerStatusChange}
              loading={bannersLoading}
            />
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Banner Categories</h2>
              <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="metallic-gradient">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Category
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingCategory ? "Edit Category" : "Create Category"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="category-title">Title</Label>
                      <Input
                        id="category-title"
                        value={categoryForm.title}
                        onChange={(e) => setCategoryForm({ ...categoryForm, title: e.target.value })}
                        placeholder="Enter category title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="category-status">Status</Label>
                      <Select value={categoryForm.status} onValueChange={(value) => setCategoryForm({ ...categoryForm, status: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PENDING">Pending</SelectItem>
                          <SelectItem value="ACTIVE">Active</SelectItem>
                          <SelectItem value="INACTIVE">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={editingCategory ? handleUpdateCategory : handleCreateCategory} className="flex-1">
                        {editingCategory ? "Update" : "Create"}
                      </Button>
                      <Button variant="outline" onClick={resetCategoryDialog} className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <DataTable
              columns={categoryColumns}
              data={categories}
              searchPlaceholder="Search categories..."
              onEdit={handleEditCategory}
              onDelete={handleCategoryStatusChange}
              loading={categoriesLoading}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Banners;