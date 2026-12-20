export default function Summary({ income, expense, balance }) {
  return (
    <section className="summary">
      <div>Доходы: {income.toFixed(2)}</div>
      <div>Расходы: {expense.toFixed(2)}</div>
      <div>Баланс: {balance.toFixed(2)}</div>
    </section>
  );
}
