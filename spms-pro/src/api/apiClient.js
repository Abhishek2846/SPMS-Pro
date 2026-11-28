import { authHeaders, clearSession } from './authApi';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5132/api';

export async function apiRequest(endpoint, options = {}) {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: { ...authHeaders(), ...(options.headers || {}) }
  });

  if (res.status === 401) {
    clearSession();
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
    throw new Error('Session expired. Please log in again.');
  }

  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok || (json && json.success === false)) {
    const validationErrors = Array.isArray(json?.errors) && json.errors.length > 0
      ? json.errors.join(' | ')
      : null;
    const message = validationErrors || json?.message || `Request failed (${res.status} ${res.statusText})`;
    throw new Error(message);
  }

  return json ? json.data : null;
}
