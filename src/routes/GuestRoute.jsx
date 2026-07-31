import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const GuestRoute = () => {
  const { isAuthenticated, requires2FA } = useAuth();
  if (isAuthenticated && !requires2FA) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default GuestRoute;
