import { useState } from "react";
import { bannerCategoriesAPI } from "@/lib/api/services";

export interface BannerCategory {
  id: string;
  title: string;
  status: "PENDING" | "ACTIVE" | "INACTIVE" | "DELETED";
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBannerCategoryDto {
  title: string;
  status?: "PENDING" | "ACTIVE" | "INACTIVE";
}

export interface UpdateBannerCategoryDto {
  title?: string;
  status?: "PENDING" | "ACTIVE" | "INACTIVE";
}

export interface QueryBannerCategoryDto {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: string[];
}

export const useBannerCategories = () => {
  const [categories, setCategories] = useState<BannerCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 0,
    limit: 10,
  });

  const getCategories = async (params: QueryBannerCategoryDto = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannerCategoriesAPI.getAll(params);
      const categoriesData = response.data.data || [];
      setCategories(categoriesData);
      setPagination({
        total: response.data.total || 0,
        page: Math.floor((params.offset || 0) / (params.limit || 10)),
        limit: params.limit || 10,
      });
    } catch (err: any) {
      setError(err.message || "Failed to fetch banner categories");
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannerCategoriesAPI.getById(id);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch banner category");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createCategory = async (data: CreateBannerCategoryDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannerCategoriesAPI.create(data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to create banner category");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateCategory = async (id: string, data: UpdateBannerCategoryDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannerCategoriesAPI.update(id, data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to update banner category");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateCategoryStatus = async (id: string, status: "PENDING" | "ACTIVE" | "INACTIVE" | "DELETED") => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannerCategoriesAPI.updateStatus(id, status);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to update banner category status");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    categories,
    loading,
    error,
    pagination,
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    updateCategoryStatus,
  };
};