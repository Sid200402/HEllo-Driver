import { useState } from "react";
import { bannersAPI } from "@/lib/api/services";

export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  categoryId: string;
  status: "PENDING" | "ACTIVE" | "INACTIVE" | "DELETED";
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBannerDto {
  title: string;
  imageUrl: string;
  categoryId: string;
  status?: "PENDING" | "ACTIVE" | "INACTIVE";
}

export interface UpdateBannerDto {
  title?: string;
  imageUrl?: string;
  categoryId?: string;
  status?: "PENDING" | "ACTIVE" | "INACTIVE";
}

export interface QueryBannerDto {
  limit?: number;
  offset?: number;
  keyword?: string;
  status?: string[];
  categoryId?: string;
}

export const useBanners = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 0,
    limit: 10,
  });

  const getBanners = async (params: QueryBannerDto = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.getAll(params);
      const bannersData = response.data.data || [];
      setBanners(bannersData);
      setPagination({
        total: response.data.total || 0,
        page: Math.floor((params.offset || 0) / (params.limit || 10)),
        limit: params.limit || 10,
      });
    } catch (err: any) {
      setError(err.message || "Failed to fetch banners");
      setBanners([]);
    } finally {
      setLoading(false);
    }
  };

  const getBannerById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.getById(id);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch banner");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getBannersByCategory = async (categoryId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.getByCategory(categoryId);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch banners by category");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createBanner = async (data: CreateBannerDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.create(data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to create banner");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBanner = async (id: string, data: UpdateBannerDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.update(id, data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to update banner");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBannerStatus = async (id: string, status: "PENDING" | "ACTIVE" | "INACTIVE" | "DELETED") => {
    setLoading(true);
    setError(null);
    try {
      const response = await bannersAPI.updateStatus(id, status);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to update banner status");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    banners,
    loading,
    error,
    pagination,
    getBanners,
    getBannerById,
    getBannersByCategory,
    createBanner,
    updateBanner,
    updateBannerStatus,
  };
};