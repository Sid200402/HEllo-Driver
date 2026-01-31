import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { adminLoginSendOTP, adminLoginVerifyOTP, logout, clearError } from "../store/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, user, loading, error } = useSelector((state: RootState) => state.auth);

  const loginSendOTP = async (credentials: { loginId: string; password: string }) => {
    return dispatch(adminLoginSendOTP(credentials));
  };

  const loginVerifyOTP = async (data: { loginId: string; otp: string }) => {
    return dispatch(adminLoginVerifyOTP(data));
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    isAuthenticated,
    user,
    loading,
    error,
    loginSendOTP,
    loginVerifyOTP,
    logoutUser,
    clearAuthError,
  };
};