const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5132/api';

export function getToken() {
  return localStorage.getItem('spms_token');
}

export function setToken(token) {
  localStorage.setItem('spms_token', token);
}

export function removeToken() {
  localStorage.removeItem('spms_token');
}

export function getStoredUser() {
  const raw = localStorage.getItem('spms_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  localStorage.setItem('spms_user', JSON.stringify(user));
}

export function removeStoredUser() {
  localStorage.removeItem('spms_user');
}

export function clearSession() {
  removeToken();
  removeStoredUser();
}

export function authHeaders() {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE_URL}/Auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const json = await res.json();

  if (!res.ok || !json.success) {
    const validationErrors = Array.isArray(json?.errors) && json.errors.length > 0
      ? json.errors.join(' | ')
      : null;
    throw new Error(validationErrors || json.message || 'Login failed');
  }

  setToken(json.data.token);
  setStoredUser(json.data);
  return json.data;
}

export async function fetchCurrentUser() {
  const res = await fetch(`${API_BASE_URL}/Auth/me`, {
    headers: authHeaders()
  });

  if (res.status === 401) {
    clearSession();
    throw new Error('Session expired. Please log in again.');
  }

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.message || 'Failed to fetch user profile');
  }

  return json.data;
}

export async function changePassword(currentPassword, newPassword) {
  const res = await fetch(`${API_BASE_URL}/Auth/change-password`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ currentPassword, newPassword })
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    const validationErrors = Array.isArray(json?.errors) && json.errors.length > 0
      ? json.errors.join(' | ')
      : null;
    throw new Error(validationErrors || json.message || 'Failed to change password');
  }

  return json;
}
