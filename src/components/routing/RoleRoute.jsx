import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";

export default function RoleRoute({ allowedRole, children }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const redirectTo = `${location.pathname}${location.search}`;
    return <Navigate to={`/sesion/nueva?redirect=${encodeURIComponent(redirectTo)}`} replace />;
  }

  if (role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
