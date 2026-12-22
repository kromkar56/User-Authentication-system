const BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export function getToken() {
  return localStorage.getItem('token');
}

export function setToken(token) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

// Small fetch wrapper: adds the token, parses JSON and throws on errors
export async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Token expired or was revoked - let the app know so it can log the user out
    if (res.status === 401 && token) {
      window.dispatchEvent(new CustomEvent('auth:expired', { detail: data.message }));
    }
    const error = new Error(data.message || `API request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }

  return data;
}
