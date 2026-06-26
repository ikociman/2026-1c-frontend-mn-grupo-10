import apiClient from "./apiClient";

export async function login(email, password) {
  const response = await apiClient.post("/login", { email, password });
  return response.data.data;
}
