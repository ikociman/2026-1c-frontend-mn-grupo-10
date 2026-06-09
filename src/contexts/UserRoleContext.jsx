import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const UserRoleContext = createContext(null);

const DOCTOR_PATHS = ["/availabilities", "/scheduler"];
const PATIENT_PATHS = ["/appointments", "/reservar", "/confirmar-reserva", "/reserva-confirmada"];

function isDoctorPath(pathname) {
  return DOCTOR_PATHS.includes(pathname) || pathname.startsWith("/consultation/");
}

function isPatientPath(pathname) {
  return PATIENT_PATHS.includes(pathname);
}

export function UserRoleProvider({ children }) {
  const [role, setRole] = useState("patient");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const toggleRole = useCallback(() => {
    setRole((currentRole) => {
      const nextRole = currentRole === "patient" ? "doctor" : "patient";

      if (nextRole === "patient" && isDoctorPath(pathname)) {
        navigate("/");
      }

      if (nextRole === "doctor" && isPatientPath(pathname)) {
        navigate("/");
      }

      return nextRole;
    });
  }, [navigate, pathname]);

  const value = useMemo(
    () => ({
      role,
      isDoctor: role === "doctor",
      isPatient: role === "patient",
      toggleRole,
    }),
    [role, toggleRole],
  );

  return (
    <UserRoleContext.Provider value={value}>{children}</UserRoleContext.Provider>
  );
}

export function useUserRole() {
  const context = useContext(UserRoleContext);

  if (!context) {
    throw new Error("useUserRole debe usarse dentro de UserRoleProvider");
  }

  return context;
}
