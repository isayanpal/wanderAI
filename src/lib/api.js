import { clearUser } from "./session";

// Calls our own /api functions, which hold the secret keys.
export const apiFetch = async (path, { body, ...options } = {}) => {
  const response = await fetch(path, {
    ...options,
    ...(body && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });
  if (response.status === 401) clearUser();
  if (!response.ok) {
    const error = new Error(`${path} failed: ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
};
