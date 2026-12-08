import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: { 'Content-Type': 'application/json' },
});

function extractError(err, fallback) {
  const serverMsg = err?.response?.data?.message || err?.response?.data?.error;
  return new Error(serverMsg || err?.message || fallback);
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
    const { data } = await api.post('/cranes', payload);
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to register crane');
  }
}

export async function updateCraneStatus(id, status) {
  try {
    const { data } = await api.patch(`/cranes/${id}/status`, null, {
      params: { status },
    });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to update crane status');
  }
}

export async function deleteCraneById(id) {
  try {
    await api.delete(`/cranes/${id}`);
  } catch (err) {
    throw extractError(err, 'Unable to delete crane');
  }
}

export async function fetchQuotes() {
  try {
    const { data } = await api.get('/quotes');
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
    });
    return data;
  } catch (err) {
    throw extractError(err, 'Unable to update quote status');
  }
}
