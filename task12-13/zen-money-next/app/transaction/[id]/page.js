'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import Message from '@/components/Message';
import TransactionDetails from '@/components/TransactionDetails';
import TransactionForm from '@/components/TransactionForm';
import { useCategories } from '@/hooks/useCategories';
import { useTransaction } from '@/hooks/useTransaction';

export default function TransactionPage() {
  const { id } = useParams();
  const { categories } = useCategories();
  const { transaction, isEditing, error, setIsEditing, updateTransaction, removeTransaction } =
    useTransaction(id);

  return (
    <>
      <Link href="/">← К списку</Link>
      <h2>Операция #{id}</h2>
      <Message text={error} />
      {transaction && !isEditing && (
        <>
          <TransactionDetails transaction={transaction} />
          <div className="row">
            <button type="button" onClick={() => setIsEditing(true)}>
              Изменить
            </button>
            <button type="button" onClick={removeTransaction}>
              Удалить
            </button>
          </div>
        </>
      )}
      {transaction && isEditing && (
        <div className="row">
          <TransactionForm
            categories={categories}
            initialTransaction={transaction}
            submitLabel="Сохранить"
            onSubmit={updateTransaction}
          />
          <button type="button" onClick={() => setIsEditing(false)}>
            Отмена
          </button>
        </div>
      )}
    </>
  );
}
