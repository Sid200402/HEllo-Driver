import { useState } from "react";
import axiosInstance from "@/lib/api/axios";

export interface WalletStats {
  totalWalletBalance: number;
  todayRecharges: {
    amount: number;
    count: number;
  };
  todayDeductions: {
    amount: number;
    count: number;
  };
}

export interface WalletBalance {
  id: string;
  accountId: string;
  balance: number;
  totalRecharged: number;
  totalDeducted: number;
  lastRechargeDate: string;
  status: string;
  account: {
    id: string;
    email: string;
    phoneNumber: string;
    userId: string;
    driver: {
      id: string;
      firstName: string;
      lastName: string;
      profilePicture: string;
      rating: number;
      totalRides: number;
    };
  };
  lastPaymentMethod: string;
  lastPaymentGateway: string;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  accountId: string;
  amount: number;
  type: "RECHARGE" | "DEDUCTION" | "REFUND" | "BONUS" | "PENALTY";
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  referenceId: string;
  transactionDate: string;
  paymentMethod?: string;
  paymentGateway?: string;
}

export const useWallet = () => {
  const [walletStats, setWalletStats] = useState<WalletStats | null>(null);
  const [walletBalances, setWalletBalances] = useState<WalletBalance[]>([]);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getWalletStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get("/driver-wallet/stats");
      setWalletStats(response.data.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch wallet stats");
    } finally {
      setLoading(false);
    }
  };

  const getWalletBalances = async (params?: {
    limit?: number;
    offset?: number;
    search?: string;
    status?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get("/driver-wallet/balances/all", { params });
      setWalletBalances(response.data.data.result || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch wallet balances");
      setWalletBalances([]);
    } finally {
      setLoading(false);
    }
  };

  const getWalletTransactions = async (params?: {
    accountId?: string;
    type?: string;
    limit?: number;
    offset?: number;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get("/driver-wallet/transactions", { params });
      setWalletTransactions(response.data.data.result || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch wallet transactions");
      setWalletTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const rechargeWallet = async (data: {
    accountId: string;
    amount: number;
    paymentMethod: string;
    paymentGateway?: string;
    gatewayTransactionId?: string;
    description?: string;
    referenceId?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.post("/driver-wallet/recharge", data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to recharge wallet");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deductFromWallet = async (data: {
    accountId: string;
    amount: number;
    description: string;
    referenceId?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.post("/driver-wallet/deduct", data);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to deduct from wallet");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    walletStats,
    walletBalances,
    walletTransactions,
    loading,
    error,
    getWalletStats,
    getWalletBalances,
    getWalletTransactions,
    rechargeWallet,
    deductFromWallet,
  };
};