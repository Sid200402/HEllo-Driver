import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchCategories,
  fetchVehicleTypes,
  fetchCarCompanies,
  createCategory,
  createVehicleType,
  createCarCompany,
  updateCategory,
  updateVehicleType,
  updateCarCompany,
  updateCategoryStatus,
  updateVehicleTypeStatus,
  updateCarCompanyStatus,
  clearError
} from "../store/slices/master-data";
import { 
  FetchMasterDataParams,
  CreateCategoryParams,
  CreateVehicleTypeParams,
  CreateCarCompanyParams,
  UpdateCategoryParams,
  UpdateVehicleTypeParams,
  UpdateCarCompanyParams,
  UpdateStatusParams
} from "../store/slices/master-data/types";

export const useMasterData = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, vehicleTypes, carCompanies, loading, error, pagination } = useSelector((state: RootState) => state.masterData);

  // Categories
  const getCategories = (params?: FetchMasterDataParams) => {
    return dispatch(fetchCategories(params));
  };

  const createNewCategory = (params: CreateCategoryParams) => {
    return dispatch(createCategory(params));
  };

  const updateExistingCategory = (params: UpdateCategoryParams) => {
    return dispatch(updateCategory(params));
  };

  const updateCategoryStatusAction = (params: UpdateStatusParams) => {
    return dispatch(updateCategoryStatus(params));
  };

  // Vehicle Types
  const getVehicleTypes = (params?: FetchMasterDataParams) => {
    return dispatch(fetchVehicleTypes(params));
  };

  const createNewVehicleType = (params: CreateVehicleTypeParams) => {
    return dispatch(createVehicleType(params));
  };

  const updateExistingVehicleType = (params: UpdateVehicleTypeParams) => {
    return dispatch(updateVehicleType(params));
  };

  const updateVehicleTypeStatusAction = (params: UpdateStatusParams) => {
    return dispatch(updateVehicleTypeStatus(params));
  };

  // Car Companies
  const getCarCompanies = (params?: FetchMasterDataParams) => {
    return dispatch(fetchCarCompanies(params));
  };

  const createNewCarCompany = (params: CreateCarCompanyParams) => {
    return dispatch(createCarCompany(params));
  };

  const updateExistingCarCompany = (params: UpdateCarCompanyParams) => {
    return dispatch(updateCarCompany(params));
  };

  const updateCarCompanyStatusAction = (params: UpdateStatusParams) => {
    return dispatch(updateCarCompanyStatus(params));
  };

  const clearMasterDataError = () => {
    dispatch(clearError());
  };

  return {
    categories,
    vehicleTypes,
    carCompanies,
    loading,
    error,
    pagination,
    getCategories,
    createNewCategory,
    updateExistingCategory,
    updateCategoryStatusAction,
    getVehicleTypes,
    createNewVehicleType,
    updateExistingVehicleType,
    updateVehicleTypeStatusAction,
    getCarCompanies,
    createNewCarCompany,
    updateExistingCarCompany,
    updateCarCompanyStatusAction,
    clearMasterDataError,
  };
};