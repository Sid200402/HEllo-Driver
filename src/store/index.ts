import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice";
import driversSlice from "./slices/driver";
import applicationsSlice from "./slices/application";
import ridesSlice from "./slices/rides";
import taxSlice from "./slices/tax";
import serviceTypesSlice from "./slices/service-types";
import locationsSlice from "./slices/locations";
import masterDataSlice from "./slices/master-data";
import dashboardSlice from "./slices/dashboardSlice";
import { userReducer } from "./slices/user";
import { paymentReducer } from "./slices/payment";
import { zoneReducer } from "./slices/zones";
import globalParametersReducer from "./slices/global-parameters";
import systemSettingsReducer from "./slices/system-settings/slice";
import emailReducer from "./slices/email";
import maintenanceReducer from "./slices/maintenance";
import promoCodesReducer from "./slices/promo-codes";
import faqSlice from "./slices/faq";
import faqCategoriesSlice from "./slices/faq-categories";
import pagesSlice from "./slices/pages";
import smsReducer from "./slices/sms";
import timeZonesReducer from "./slices/time-zones";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    drivers: driversSlice,
    applications: applicationsSlice,
    users: userReducer,
    rides: ridesSlice,
    tax: taxSlice,
    serviceTypes: serviceTypesSlice,
    locations: locationsSlice,
    masterData: masterDataSlice,
    dashboard: dashboardSlice,
    payment: paymentReducer,
    zones: zoneReducer,
    globalParameters: globalParametersReducer,
    systemSettings: systemSettingsReducer,
    email: emailReducer,
    maintenance: maintenanceReducer,
    promoCodes: promoCodesReducer,
    sms: smsReducer,
    faq: faqSlice,
    faqCategories: faqCategoriesSlice,
    pages: pagesSlice,
    timeZones: timeZonesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;