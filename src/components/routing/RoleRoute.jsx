import { Navigate } from "react-router-dom";
import { useUserRole } from "../../contexts/UserRoleContext";

export default function RoleRoute({ allowedRole, children }) {
  const { role } = useUserRole();

  if (role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
