const FILTERS_KEY = 'zen-money-filters';

export const EMPTY_FILTERS = { category_id: '', type: '', from: '', to: '' };

export const TYPE_LABELS = { income: 'Доход', expense: 'Расход' };

export const loadFilters = () => {
  const saved = localStorage.getItem(FILTERS_KEY);
  return saved ? { ...EMPTY_FILTERS, ...JSON.parse(saved) } : EMPTY_FILTERS;
};

export const saveFilters = (filters) => {
  localStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
};

export const calcSummary = (transactions) => {
  const sumByType = (type) =>
    transactions
      .filter((transaction) => transaction.type === type)
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  const income = sumByType('income');
  const expense = sumByType('expense');
  return { income, expense, balance: income - expense };
};

export const validateTransaction = ({ amount, category_id, date }) => {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Введите сумму больше 0';
  }
  if (!category_id) {
    return 'Выберите категорию';
  }
  if (!date) {
    return 'Укажите дату';
  }
  return null;
};

export const getErrorMessage = (error) =>
  error.message === 'Failed to fetch' ? 'Сервер недоступен' : error.message;
