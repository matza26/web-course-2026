export default function Stats({ total, active, completed }) {
  return (
    <p className="stats">
      Всего: {total}, Осталось: {active}, Выполнено: {completed}
    </p>
  );
}

