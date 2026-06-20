import { useCallback, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserRoleContext } from "./userRoleContextValue";

const DOCTOR_PATHS = ["/availabilities", "/scheduler"];
const PATIENT_PATHS = ["/appointments", "/reservar", "/confirmar-reserva", "/reserva-confirmada"];

const PATIENT_USER_ID = import.meta.env.VITE_PATIENT_USER_ID || "patient-user-id";
const DOCTOR_USER_ID = import.meta.env.VITE_DOCTOR_USER_ID || "doctor-user-id";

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
      userId: role === "patient" ? PATIENT_USER_ID : DOCTOR_USER_ID,
      toggleRole,
    }),
    [role, toggleRole],
  );

  return (
    <UserRoleContext.Provider value={value}>{children}</UserRoleContext.Provider>
  );
}

