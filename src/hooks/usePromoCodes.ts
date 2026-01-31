import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchPromoCodes,
  fetchPromoStats,
  fetchRedemptions,
  createPromoCode,
  clearError
} from "../store/slices/promo-codes";
import { 
  CreatePromoCodeParams
} from "../store/slices/promo-codes/types";

export const usePromoCodes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { promoCodes, stats, redemptions, loading, error } = useSelector((state: RootState) => state.promoCodes);

  const getPromoCodes = () => {
    return dispatch(fetchPromoCodes());
  };

  const getPromoStats = () => {
    return dispatch(fetchPromoStats());
  };

  const getRedemptions = () => {
    return dispatch(fetchRedemptions());
  };

  const createNewPromoCode = (params: CreatePromoCodeParams) => {
    return dispatch(createPromoCode(params));
  };

  const clearPromoCodesError = () => {
    dispatch(clearError());
  };

  return {
    promoCodes,
    stats,
    redemptions,
    loading,
    error,
    getPromoCodes,
    getPromoStats,
    getRedemptions,
    createNewPromoCode,
    clearPromoCodesError,
  };
};