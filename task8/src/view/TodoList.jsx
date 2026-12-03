import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.map(({ id, text, completed, createdAt }) => (
        <TodoItem
          key={id}
          id={id}
          text={text}
          completed={completed}
          createdAt={createdAt}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

