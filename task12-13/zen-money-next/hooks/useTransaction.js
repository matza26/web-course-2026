'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/client/api';
import { getErrorMessage, validateTransaction } from '@/lib/client/model';

export const useTransaction = (id) => {
  const router = useRouter();
  const [transaction, setTransaction] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');

  const loadTransaction = useCallback(async () => {
    try {
      setTransaction(await api.getTransaction(id));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }, [id]);

  useEffect(() => {
    loadTransaction();
  }, [loadTransaction]);

  const updateTransaction = async (data) => {
    const validationError = validateTransaction(data);
    if (validationError) {
      setError(validationError);
      return;
    }
    try {
      setTransaction(await api.updateTransaction(id, data));
      setIsEditing(false);
      setError('');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  const removeTransaction = async () => {
    try {
      await api.deleteTransaction(id);
      router.push('/');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return { transaction, isEditing, error, setIsEditing, updateTransaction, removeTransaction };
};
