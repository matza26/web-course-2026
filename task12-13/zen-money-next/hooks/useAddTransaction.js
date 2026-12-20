'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/client/api';
import { getErrorMessage, validateTransaction } from '@/lib/client/model';

export const useAddTransaction = () => {
  const router = useRouter();
  const [error, setError] = useState('');

  const addTransaction = async (transaction) => {
    const validationError = validateTransaction(transaction);
    if (validationError) {
      setError(validationError);
      return;
    }
    try {
      await api.createTransaction(transaction);
      router.push('/');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return { error, addTransaction };
};
