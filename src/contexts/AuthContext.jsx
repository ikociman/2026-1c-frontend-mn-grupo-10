import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./authContextValue";
import { ROLES } from "../constants/roles";

const TOKEN_STORAGE_KEY = "access_token";

function decodeJwtPayload(token) {
  if (!token) {
    return null;
  }

  try {
    const payload = token.split(".")[1];
    const normalizedPayload = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(payload.length / 4) * 4, "=");
    return JSON.parse(window.atob(normalizedPayload));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const navigate = useNavigate();
  const jwtPayload = useMemo(() => decodeJwtPayload(token), [token]);
  const user = jwtPayload;
  const role = jwtPayload?.role.toLowerCase() || null;

  const setAccessToken = useCallback((accessToken) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
    setToken(accessToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    navigate("/login");
  }, [navigate]);

  const value = useMemo(
    () => ({
      token,
      user,
      role,
      isAuthenticated: Boolean(token),
      isDoctor: role === ROLES.Doctor,
      isPatient: role === ROLES.Patient,
      setAccessToken,
      logout,
    }),
    [token, user, role, setAccessToken, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
