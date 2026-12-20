import Link from 'next/link';

export default function TransactionList({ transactions, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Дата</th>
          <th>Категория</th>
          <th>Сумма</th>
          <th>Комментарий</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((transaction) => (
          <tr key={transaction.id} className={transaction.type}>
            <td>{transaction.date}</td>
            <td>{transaction.category_name}</td>
            <td>
              {transaction.type === 'income' ? '+' : '-'}
              {transaction.amount}
            </td>
            <td>{transaction.comment}</td>
            <td className="actions">
              <Link href={`/transaction/${transaction.id}`}>Подробнее</Link>
              <button type="button" onClick={() => onDelete(transaction.id)}>
                Удалить
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
