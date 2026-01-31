import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchFaqCategories, 
  createFaqCategory, 
  updateFaqCategory, 
  updateFaqCategoryStatus, 
  fetchFaqCategoryById,
  clearError, 
  clearSelectedCategory 
} from "../store/slices/faq-categories";
import { 
  FetchFaqCategoriesParams, 
  CreateFaqCategoryParams, 
  UpdateFaqCategoryParams, 
  UpdateFaqCategoryStatusParams 
} from "../store/slices/faq-categories/types";

export const useFaqCategories = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, selectedCategory, loading, error, pagination } = useSelector((state: RootState) => state.faqCategories);

  const getCategories = (params?: FetchFaqCategoriesParams) => {
    return dispatch(fetchFaqCategories(params));
  };

  const createNewCategory = (params: CreateFaqCategoryParams) => {
    return dispatch(createFaqCategory(params));
  };

  const updateExistingCategory = (params: UpdateFaqCategoryParams) => {
    return dispatch(updateFaqCategory(params));
  };

  const updateStatus = (params: UpdateFaqCategoryStatusParams) => {
    return dispatch(updateFaqCategoryStatus(params));
  };

  const getCategoryById = (id: string) => {
    return dispatch(fetchFaqCategoryById(id));
  };

  const clearCategoriesError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedCategory());
  };

  return {
    categories,
    selectedCategory,
    loading,
    error,
    pagination,
    getCategories,
    createNewCategory,
    updateExistingCategory,
    updateStatus,
    getCategoryById,
    clearCategoriesError,
    clearSelected,
  };
};