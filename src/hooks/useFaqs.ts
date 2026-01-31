import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchFaqs, 
  createFaq, 
  updateFaq, 
  updateFaqStatus, 
  fetchFaqById,
  softDeleteFaq,
  hardDeleteFaq,
  clearError, 
  clearSelectedFaq 
} from "../store/slices/faq";
import { 
  FetchFaqsParams, 
  CreateFaqParams, 
  UpdateFaqParams, 
  UpdateFaqStatusParams 
} from "../store/slices/faq/types";

export const useFaqs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { faqs, selectedFaq, loading, error, pagination } = useSelector((state: RootState) => state.faq);

  const getFaqs = (params?: FetchFaqsParams) => {
    return dispatch(fetchFaqs(params));
  };

  const createNewFaq = (params: CreateFaqParams) => {
    return dispatch(createFaq(params));
  };

  const updateExistingFaq = (params: UpdateFaqParams) => {
    return dispatch(updateFaq(params));
  };

  const updateStatus = (params: UpdateFaqStatusParams) => {
    return dispatch(updateFaqStatus(params));
  };

  const getFaqById = (id: string) => {
    return dispatch(fetchFaqById(id));
  };

  const softDelete = (id: string) => {
    return dispatch(softDeleteFaq(id));
  };

  const hardDelete = (id: string) => {
    return dispatch(hardDeleteFaq(id));
  };

  const clearFaqsError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedFaq());
  };

  return {
    faqs,
    selectedFaq,
    loading,
    error,
    pagination,
    getFaqs,
    createNewFaq,
    updateExistingFaq,
    updateStatus,
    getFaqById,
    softDelete,
    hardDelete,
    clearFaqsError,
    clearSelected,
  };
};