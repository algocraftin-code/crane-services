import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

export const submitQuoteRequest = async (payload) => {
  const { data } = await api.post('/quotes', payload);
  return data;
};

export const fetchCranes = async () => {
  const { data } = await api.get('/cranes');
  return data;
};

export const createCrane = async (payload) => {
  const { data } = await api.post('/cranes', payload);
  return data;
};

export const deleteCraneById = async (id) => {
  await api.delete(`/cranes/${id}`);
};
