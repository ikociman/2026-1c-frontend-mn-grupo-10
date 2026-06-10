import { useContext } from "react";
import { UserRoleContext } from "./userRoleContextValue";

export function useUserRole() {
  const context = useContext(UserRoleContext);

  if (!context) {
    throw new Error("useUserRole debe usarse dentro de UserRoleProvider");
  }

  return context;
}
