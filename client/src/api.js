// In production the React app is served by the same Express server, so API calls
// use the same address (""). In development, Vite forwards /api and /auth to
// http://localhost:3000 (see vite.config.js). VITE_API_URL can override both.
export const API = import.meta.env.VITE_API_URL || "";

export async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    throw new Error((data && data.error) || "Request failed");
  }
  return data;
}
