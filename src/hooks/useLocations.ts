import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { 
  fetchCountries,
  fetchStates,
  fetchCities,
  createCountry,
  createState,
  createCity,
  updateCountry,
  updateState,
  updateCity,
  updateCountryStatus,
  updateStateStatus,
  updateCityStatus,
  deleteCountry,
  deleteState,
  deleteCity,
  clearError,
  clearCities
} from "../store/slices/locations";
import { 
  FetchLocationsParams,
  CreateCountryParams,
  CreateStateParams,
  CreateCityParams,
  UpdateCountryParams,
  UpdateStateParams,
  UpdateCityParams,
  UpdateLocationStatusParams
} from "../store/slices/locations/types";

export const useLocations = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { countries, states, cities, loading, error, pagination, countriesPagination, statesPagination, citiesPagination, zoneDropdownPagination } = useSelector((state: RootState) => state.locations);

  const getCountries = (params?: FetchLocationsParams) => {
    return dispatch(fetchCountries(params));
  };

  const getStates = (params?: FetchLocationsParams) => {
    return dispatch(fetchStates(params));
  };

  const getCities = (params?: FetchLocationsParams) => {
    return dispatch(fetchCities(params));
  };

  const createNewCountry = (params: CreateCountryParams) => {
    return dispatch(createCountry(params));
  };

  const createNewState = (params: CreateStateParams) => {
    return dispatch(createState(params));
  };

  const createNewCity = (params: CreateCityParams) => {
    return dispatch(createCity(params));
  };

  const updateExistingCountry = (params: UpdateCountryParams) => {
    return dispatch(updateCountry(params));
  };

  const updateExistingState = (params: UpdateStateParams) => {
    return dispatch(updateState(params));
  };

  const updateExistingCity = (params: UpdateCityParams) => {
    return dispatch(updateCity(params));
  };

  const updateCountryStatusAction = (params: UpdateLocationStatusParams) => {
    return dispatch(updateCountryStatus(params));
  };

  const updateStateStatusAction = (params: UpdateLocationStatusParams) => {
    return dispatch(updateStateStatus(params));
  };

  const updateCityStatusAction = (params: UpdateLocationStatusParams) => {
    return dispatch(updateCityStatus(params));
  };

  const deleteCountryAction = (id: string) => {
    return dispatch(deleteCountry(id));
  };

  const deleteStateAction = (id: string) => {
    return dispatch(deleteState(id));
  };

  const deleteCityAction = (id: string) => {
    return dispatch(deleteCity(id));
  };

  const clearLocationsError = () => {
    dispatch(clearError());
  };

  const clearCitiesData = () => {
    dispatch(clearCities());
  };

  return {
    countries,
    states,
    cities,
    loading,
    error,
    pagination,
    countriesPagination,
    statesPagination,
    citiesPagination,
    getCountries,
    getStates,
    getCities,
    createNewCountry,
    createNewState,
    createNewCity,
    updateExistingCountry,
    updateExistingState,
    updateExistingCity,
    updateCountryStatusAction,
    updateStateStatusAction,
    updateCityStatusAction,
    deleteCountryAction,
    deleteStateAction,
    deleteCityAction,
    clearLocationsError,
    clearCities: clearCitiesData,
    zoneDropdownPagination,
  };
};