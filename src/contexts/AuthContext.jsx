import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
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

function isTokenExpired(jwtPayload) {
  if (!jwtPayload?.exp) {
    return false;
  }

  return Date.now() >= jwtPayload.exp * 1000;
}

function getStoredAccessToken() {
  const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
  const jwtPayload = decodeJwtPayload(storedToken);

  if (storedToken && (!jwtPayload || isTokenExpired(jwtPayload))) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    return null;
  }

  return storedToken;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredAccessToken);
  const queryClient = useQueryClient();
  const jwtPayload = useMemo(() => decodeJwtPayload(token), [token]);
  const user = jwtPayload;
  const role = jwtPayload?.role || null;
  const isAuthenticated = token && jwtPayload && !isTokenExpired(jwtPayload);

  const setAccessToken = useCallback((accessToken) => {
    const payload = decodeJwtPayload(accessToken);

    if (!payload || isTokenExpired(payload)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setToken(null);
      return;
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
    setToken(accessToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    if (!token || !jwtPayload) {
      return undefined;
    }

    if (!jwtPayload.exp) {
      return undefined;
    }

    const expiresInMs = jwtPayload.exp * 1000 - Date.now();
    const timeoutId = window.setTimeout(logout, Math.max(expiresInMs, 0));

    return () => window.clearTimeout(timeoutId);
  }, [token, jwtPayload, logout]);

  const value = useMemo(
    () => ({
      token,
      user,
      role,
      isAuthenticated,
      isDoctor: role === ROLES.Doctor,
      isPatient: role === ROLES.Patient,
      setAccessToken,
      logout,
    }),
    [token, user, role, isAuthenticated, setAccessToken, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
