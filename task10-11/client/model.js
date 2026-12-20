import * as api from './api.js';

const FILTERS_KEY = 'zen-money-filters';

const EMPTY_FILTERS = { category_id: '', type: '', from: '', to: '' };

const loadFilters = () => {
  const saved = localStorage.getItem(FILTERS_KEY);
  return saved ? { ...EMPTY_FILTERS, ...JSON.parse(saved) } : { ...EMPTY_FILTERS };
};

export const createModel = () => {
  const state = {
    categories: [],
    transactions: [],
    filters: loadFilters(),
    editingId: null,
  };

  const getState = () => state;

  const loadCategories = async () => {
    state.categories = await api.getCategories();
  };

  const loadTransactions = async () => {
    state.transactions = await api.getTransactions(state.filters);
  };

  const setFilters = (filters) => {
    state.filters = { ...EMPTY_FILTERS, ...filters };
    localStorage.setItem(FILTERS_KEY, JSON.stringify(state.filters));
  };

  const addCategory = (category) => api.createCategory(category);

  const saveTransaction = (transaction) =>
    state.editingId
      ? api.updateTransaction(state.editingId, transaction)
      : api.createTransaction(transaction);

  const removeTransaction = (id) => api.deleteTransaction(id);

  const setEditing = (id) => {
    state.editingId = id;
  };

  const getEditingTransaction = () =>
    state.transactions.find((transaction) => transaction.id === state.editingId);

  const getSummary = () => {
    const sumByType = (type) =>
      state.transactions
        .filter((transaction) => transaction.type === type)
        .reduce((sum, transaction) => sum + transaction.amount, 0);
    const income = sumByType('income');
    const expense = sumByType('expense');
    return { income, expense, balance: income - expense };
  };

  return {
    getState,
    loadCategories,
    loadTransactions,
    setFilters,
    addCategory,
    saveTransaction,
    removeTransaction,
    setEditing,
    getEditingTransaction,
    getSummary,
  };
};
