import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

/**
 * SuperAdminRoute — restricts access to users with role "superadmin" only.
 * Redirects non-superadmins to /admin (admin dashboard).
 */
const SuperAdminRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "superadmin") return <Navigate to="/admin" replace />;

  return children;
};

export default SuperAdminRoute;
