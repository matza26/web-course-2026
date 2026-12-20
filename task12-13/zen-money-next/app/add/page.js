'use client';

import CategoryForm from '@/components/CategoryForm';
import Message from '@/components/Message';
import TransactionForm from '@/components/TransactionForm';
import { useAddTransaction } from '@/hooks/useAddTransaction';
import { useCategories } from '@/hooks/useCategories';

export default function AddPage() {
  const { categories, error: categoriesError, addCategory } = useCategories();
  const { error, addTransaction } = useAddTransaction();

  return (
    <>
      <Message text={error || categoriesError} />
      <section>
        <h2>Новая операция</h2>
        <TransactionForm categories={categories} submitLabel="Добавить" onSubmit={addTransaction} />
      </section>
      <section>
        <h2>Новая категория</h2>
        <CategoryForm onSubmit={addCategory} />
      </section>
    </>
  );
}
