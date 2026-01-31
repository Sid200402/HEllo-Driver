import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchPages, 
  createPage, 
  updatePage, 
  updatePageStatus, 
  fetchPageById,
  deletePage,
  clearError, 
  clearSelectedPage 
} from "../store/slices/pages";
import { 
  FetchPagesParams, 
  CreatePageParams, 
  UpdatePageParams, 
  UpdatePageStatusParams 
} from "../store/slices/pages/types";

export const usePages = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { pages, selectedPage, loading, error, pagination } = useSelector((state: RootState) => state.pages);

  const getPages = (params?: FetchPagesParams) => {
    return dispatch(fetchPages(params));
  };

  const createNewPage = (params: CreatePageParams) => {
    return dispatch(createPage(params));
  };

  const updateExistingPage = (params: UpdatePageParams) => {
    return dispatch(updatePage(params));
  };

  const updateStatus = (params: UpdatePageStatusParams) => {
    return dispatch(updatePageStatus(params));
  };

  const getPageById = (id: string) => {
    return dispatch(fetchPageById(id));
  };

  const deleteSinglePage = (id: string) => {
    return dispatch(deletePage(id));
  };

  const clearPagesError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedPage());
  };

  return {
    pages,
    selectedPage,
    loading,
    error,
    pagination,
    getPages,
    createNewPage,
    updateExistingPage,
    updateStatus,
    getPageById,
    deleteSinglePage,
    clearPagesError,
    clearSelected,
  };
};