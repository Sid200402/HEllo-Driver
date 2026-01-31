import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchServiceTypes, 
  fetchServiceTypeStats, 
  createServiceType, 
  updateServiceType, 
  updateServiceTypeStatus, 
  fetchServiceTypeById,
  fetchCities,
  clearError, 
  clearSelectedServiceType 
} from "../store/slices/service-types";
import { 
  FetchServiceTypesParams, 
  CreateServiceTypeParams, 
  UpdateServiceTypeParams, 
  UpdateServiceTypeStatusParams 
} from "../store/slices/service-types/types";

export const useServiceTypes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { serviceTypes, selectedServiceType, stats, cities, loading, error, pagination } = useSelector((state: RootState) => state.serviceTypes);

  const getServiceTypes = (params?: FetchServiceTypesParams) => {
    return dispatch(fetchServiceTypes(params));
  };

  const getStats = () => {
    return dispatch(fetchServiceTypeStats());
  };

  const createNewServiceType = (params: CreateServiceTypeParams) => {
    return dispatch(createServiceType(params));
  };

  const updateExistingServiceType = (params: UpdateServiceTypeParams) => {
    return dispatch(updateServiceType(params));
  };

  const updateStatus = (params: UpdateServiceTypeStatusParams) => {
    return dispatch(updateServiceTypeStatus(params));
  };

  const getServiceTypeById = (id: string) => {
    return dispatch(fetchServiceTypeById(id));
  };

  const getCities = () => {
    return dispatch(fetchCities());
  };

  const clearServiceTypesError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedServiceType());
  };

  return {
    serviceTypes,
    selectedServiceType,
    stats,
    cities,
    loading,
    error,
    pagination,
    getServiceTypes,
    getStats,
    createNewServiceType,
    updateExistingServiceType,
    updateStatus,
    getServiceTypeById,
    getCities,
    clearServiceTypesError,
    clearSelected,
  };
};