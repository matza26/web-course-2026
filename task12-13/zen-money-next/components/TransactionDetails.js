import { TYPE_LABELS } from '@/lib/client/model';

export default function TransactionDetails({ transaction }) {
  return (
    <dl className={`details ${transaction.type}`}>
      <dt>Номер</dt>
      <dd>{transaction.id}</dd>
      <dt>Тип</dt>
      <dd>{TYPE_LABELS[transaction.type]}</dd>
      <dt>Категория</dt>
      <dd>{transaction.category_name}</dd>
      <dt>Сумма</dt>
      <dd>{transaction.amount}</dd>
      <dt>Дата</dt>
      <dd>{transaction.date}</dd>
      <dt>Комментарий</dt>
      <dd>{transaction.comment || '—'}</dd>
    </dl>
  );
}
