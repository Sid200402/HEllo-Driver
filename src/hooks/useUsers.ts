import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchUsers, fetchUserById, updateUserStatus, updateUserDetails, fetchUserStats, createUser, clearError, clearSelectedUser } from "../store/slices/user";
import { FetchUsersParams, UpdateUserStatusParams, UpdateUserDetailsParams, CreateUserParams } from "../store/slices/user/types";

export const useUsers = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, selectedUser, stats, loading, error, pagination } = useSelector((state: RootState) => state.users);

  const getUsers = (params?: FetchUsersParams) => {
    return dispatch(fetchUsers(params));
  };

  const getUserById = (id: string) => {
    return dispatch(fetchUserById(id));
  };

  const createNewUser = (userData: CreateUserParams) => {
    return dispatch(createUser(userData));
  };

  const updateStatus = (params: UpdateUserStatusParams) => {
    return dispatch(updateUserStatus(params));
  };

  const updateDetails = (params: UpdateUserDetailsParams) => {
    return dispatch(updateUserDetails(params));
  };

  const getStats = () => {
    return dispatch(fetchUserStats());
  };

  const clearUsersError = () => {
    dispatch(clearError());
  };

  const clearSelected = () => {
    dispatch(clearSelectedUser());
  };

  return {
    users,
    selectedUser,
    stats,
    loading,
    error,
    pagination,
    getUsers,
    getUserById,
    createNewUser,
    updateStatus,
    updateDetails,
    getStats,
    clearUsersError,
    clearSelected,
  };
};