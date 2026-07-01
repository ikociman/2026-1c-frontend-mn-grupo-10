import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";

export default function RoleRoute({ allowedRole, children }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={'/'} replace />;
  }

  if (role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
