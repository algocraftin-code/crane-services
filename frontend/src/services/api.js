import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/api/v1';

const ADMIN_TOKEN_KEY = 'gk_admin_token';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: { 'Content-Type': 'application/json' },
});

export function getAdminToken() {
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token) {
  try {
    if (token) window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

function authHeaders() {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function extractError(err, fallback) {
  const serverMsg = err?.response?.data?.message || err?.response?.data?.error;
  return new Error(serverMsg || err?.message || fallback);
}

export async function adminLogin(username, password) {
  try {
    const { data } = await api.post('/admin/login', { username, password });
    if (data?.token) setAdminToken(data.token);
    return data;
  } catch (err) {
    throw extractError(err, 'Invalid admin credentials');
  }
}

export async function fetchCranes() {
  try {
    const { data } = await api.get('/cranes');
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to load crane fleet');
  }
}

export async function createCrane(payload) {
  try {
    const { data } = await api.post('/cranes', payload, { headers: authHeaders() });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to register crane');
  }
}

export async function updateCraneStatus(id, status) {
  try {
    const { data } = await api.patch(`/cranes/${id}/status`, null, {
      params: { status },
      headers: authHeaders(),
    });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to update crane status');
  }
}

export async function updateCraneImage(id, imageUrl) {
  try {
    const { data } = await api.patch(
      `/cranes/${id}/image`,
      { imageUrl },
      { headers: authHeaders() }
    );
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to update crane image');
  }
}

export async function deleteCraneById(id) {
  try {
    await api.delete(`/cranes/${id}`, { headers: authHeaders() });
  } catch (err) {
    throw extractError(err, 'Unable to delete crane');
  }
}

export async function fetchQuotes() {
  try {
    const { data } = await api.get('/quotes', { headers: authHeaders() });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to load quote requests');
  }
}

export async function submitQuoteRequest(payload) {
  try {
    const { data } = await api.post('/quotes', payload);
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to submit quote request');
  }
}

export async function updateQuoteStatus(id, status) {
  try {
    const { data } = await api.patch(`/quotes/${id}/status`, null, {
      params: { status },
      headers: authHeaders(),
    });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to update quote status');
  }
}
