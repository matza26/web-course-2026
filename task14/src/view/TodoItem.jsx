import { memo } from 'react';

function TodoItem({ id, text, completed, createdAt, onToggle, onDelete }) {
  return (
    <li className={completed ? 'todo-item todo-item--completed' : 'todo-item'}>
      <label className="todo-item__label">
        <input type="checkbox" checked={completed} onChange={() => onToggle(id)} />
        <span className="todo-item__text">{text}</span>
      </label>
      <time className="todo-item__date" dateTime={new Date(createdAt).toISOString()}>
        {new Date(createdAt).toLocaleString('ru-RU')}
      </time>
      <button className="button button--danger" type="button" onClick={() => onDelete(id)}>
        Удалить
      </button>
    </li>
  );
}

export default memo(TodoItem);
