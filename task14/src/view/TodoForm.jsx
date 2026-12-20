import { memo, useState } from 'react';

function TodoForm({ onAdd, validate }) {
  const [text, setText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = validate(text);
    if (message) {
      setError(message);
      return;
    }
    onAdd(text, isCompleted);
    setText('');
    setIsCompleted(false);
    setError('');
  };

  const handleTextChange = (event) => {
    setText(event.target.value);
    setError('');
  };

  const handleTypeChange = (event) => {
    setIsCompleted(event.target.value === 'completed');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form__row">
        <input
          className="todo-form__input"
          type="text"
          value={text}
          onChange={handleTextChange}
          placeholder="Новая задача"
          aria-label="Текст задачи"
        />
        <select
          className="todo-form__type"
          value={isCompleted ? 'completed' : 'active'}
          onChange={handleTypeChange}
          aria-label="Тип задачи"
        >
          <option value="active">Невыполненная</option>
          <option value="completed">Выполненная</option>
        </select>
        <button className="button button--primary" type="submit">
          Добавить
        </button>
      </div>
      {error && (
        <p className="todo-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default memo(TodoForm);
