'use client';

import { useCallback, useEffect, useState } from 'react';
import * as api from '@/lib/client/api';
import { getErrorMessage } from '@/lib/client/model';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  const loadCategories = useCallback(async () => {
    try {
      setCategories(await api.getCategories());
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const addCategory = async (category) => {
    if (!category.name) {
      setError('Введите название категории');
      return false;
    }
    try {
      await api.createCategory(category);
      setError('');
      await loadCategories();
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return false;
    }
  };

  return { categories, error, addCategory };
};
