import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchTaxes, 
  fetchTaxStats, 
  createTax, 
  updateTax, 
  updateTaxStatus, 
  fetchTaxById,
  clearError, 
  clearSelectedTax 
} from "../store/slices/tax";
import { 
  FetchTaxesParams, 
  CreateTaxParams, 
  UpdateTaxParams, 
  UpdateTaxStatusParams 
} from "../store/slices/tax/types";

export const useTax = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { taxes, selectedTax, stats, loading, error, pagination } = useSelector((state: RootState) => state.tax);

  const getTaxes = (params?: FetchTaxesParams) => {
    return dispatch(fetchTaxes(params));
  };

  const getStats = () => {
    return dispatch(fetchTaxStats());
  };

  const createNewTax = (params: CreateTaxParams) => {
    return dispatch(createTax(params));
  };

  const updateExistingTax = (params: UpdateTaxParams) => {
    return dispatch(updateTax(params));
  };

  const updateStatus = (params: UpdateTaxStatusParams) => {
    return dispatch(updateTaxStatus(params));
  };

  const getTaxById = (id: string) => {
    return dispatch(fetchTaxById(id));
  };

  const clearTaxError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedTax());
  };

  return {
    taxes,
    selectedTax,
    stats,
    loading,
    error,
    pagination,
    getTaxes,
    getStats,
    createNewTax,
    updateExistingTax,
    updateStatus,
    getTaxById,
    clearTaxError,
    clearSelected,
  };
};