'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import * as api from '@/lib/client/api';
import { calcSummary, getErrorMessage, loadFilters, saveFilters } from '@/lib/client/model';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setFilters(loadFilters());
  }, []);

  const loadTransactions = useCallback(async () => {
    try {
      setTransactions(await api.getTransactions(filters));
      setError('');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }, [filters]);

  useEffect(() => {
    if (filters) {
      loadTransactions();
    }
  }, [filters, loadTransactions]);

  const changeFilters = (nextFilters) => {
    saveFilters(nextFilters);
    setFilters(nextFilters);
  };

  const removeTransaction = async (id) => {
    try {
      await api.deleteTransaction(id);
      await loadTransactions();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  const summary = useMemo(() => calcSummary(transactions), [transactions]);

  return { transactions, filters, summary, error, changeFilters, removeTransaction };
};
