'use client';

import Filters from '@/components/Filters';
import Message from '@/components/Message';
import Summary from '@/components/Summary';
import TransactionList from '@/components/TransactionList';
import { useCategories } from '@/hooks/useCategories';
import { useTransactions } from '@/hooks/useTransactions';

export default function HomePage() {
  const { categories, error: categoriesError } = useCategories();
  const { transactions, filters, summary, error, changeFilters, removeTransaction } =
    useTransactions();

  return (
    <>
      <Message text={error || categoriesError} />
      <Summary {...summary} />
      {filters && <Filters filters={filters} categories={categories} onChange={changeFilters} />}
      <section>
        <h2>Операции</h2>
        <TransactionList transactions={transactions} onDelete={removeTransaction} />
      </section>
    </>
  );
}
