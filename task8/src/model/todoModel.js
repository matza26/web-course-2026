export const MAX_TEXT_LENGTH = 100;

export const DEFAULT_FILTER = 'all';

export const FILTERS = Object.freeze({
  all: { label: 'Все', predicate: () => true },
  active: { label: 'Активные', predicate: (todo) => !todo.completed },
  completed: { label: 'Завершённые', predicate: (todo) => todo.completed },
});

const toOptions = (dictionary) =>
  Object.freeze(Object.entries(dictionary).map(([value, { label }]) => ({ value, label })));

export const FILTER_OPTIONS = toOptions(FILTERS);

export const validateText = (text) => {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 'Текст задачи не может быть пустым';
  }
  if (trimmed.length > MAX_TEXT_LENGTH) {
    return `Текст задачи не должен превышать ${MAX_TEXT_LENGTH} символов`;
  }
  return '';
};

export const createTodo = (text, completed) => ({
  id: crypto.randomUUID(),
  text: text.trim(),
  completed,
  createdAt: Date.now(),
});

export const addTodo = (todos, todo) => [...todos, todo];

export const toggleTodo = (todos, id) =>
  todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));

export const removeTodo = (todos, id) => todos.filter((todo) => todo.id !== id);

export const selectVisibleTodos = (todos, filterKey) => todos.filter(FILTERS[filterKey].predicate);

export const computeStats = (todos) => {
  const completed = todos.filter(FILTERS.completed.predicate).length;
  return {
    total: todos.length,
    active: todos.length - completed,
    completed,
  };
};
