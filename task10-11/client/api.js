const BASE_URL = 'http://localhost:3001';

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || `Ошибка сервера: ${response.status}`);
  }
  return data;
};

export const getCategories = () => request('/categories');

export const createCategory = (category) =>
  request('/categories', { method: 'POST', body: JSON.stringify(category) });

export const getTransactions = (filters) => {
  const params = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value)
  ).toString();
  return request(`/transactions${params ? `?${params}` : ''}`);
};

export const createTransaction = (transaction) =>
  request('/transactions', { method: 'POST', body: JSON.stringify(transaction) });

export const updateTransaction = (id, transaction) =>
  request(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(transaction) });

export const deleteTransaction = (id) =>
  request(`/transactions/${id}`, { method: 'DELETE' });
