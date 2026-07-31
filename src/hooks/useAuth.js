import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import {
  loginUser,
  verifyOTPUser,
  resendOTPUser,
  googleLoginUser,
  registerUser,
  logoutUser,
  clearAuthError,
  reset2FAState,
} from "../redux/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, requires2FA, pending2FAEmail, status, error } = useSelector(
    (state) => state.auth
  );

  const login = useCallback((payload) => dispatch(loginUser(payload)), [dispatch]);
  const verifyOTP = useCallback((payload) => dispatch(verifyOTPUser(payload)), [dispatch]);
  const resendOTP = useCallback((payload) => dispatch(resendOTPUser(payload)), [dispatch]);
  const googleLogin = useCallback((payload) => dispatch(googleLoginUser(payload)), [dispatch]);
  const register = useCallback((payload) => dispatch(registerUser(payload)), [dispatch]);
  const logout = useCallback(() => dispatch(logoutUser()), [dispatch]);
  const clearError = useCallback(() => dispatch(clearAuthError()), [dispatch]);
  const reset2FA = useCallback(() => dispatch(reset2FAState()), [dispatch]);

  return {
    user,
    token,
    isAuthenticated,
    requires2FA,
    pending2FAEmail,
    isAdmin: ["admin", "superadmin", "manager", "support"].includes(user?.role?.toLowerCase()),
    isLoading: status === "loading",
    error,
    login,
    verifyOTP,
    resendOTP,
    reset2FA,
    googleLogin,
    register,
    logout,
    clearError,
  };
};
