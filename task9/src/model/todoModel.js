export const MAX_TEXT_LENGTH = 100;

export const DEFAULT_FILTER = 'all';
export const DEFAULT_SORT = 'newest';

export const FILTERS = Object.freeze({
  all: { label: 'Все', predicate: () => true },
  active: { label: 'Активные', predicate: (todo) => !todo.completed },
  completed: { label: 'Завершённые', predicate: (todo) => todo.completed },
});

export const SORTS = Object.freeze({
  newest: { label: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  oldest: { label: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  alphaAsc: { label: 'По алфавиту А→Я', compare: (a, b) => a.text.localeCompare(b.text, 'ru') },
  alphaDesc: { label: 'По алфавиту Я→А', compare: (a, b) => b.text.localeCompare(a.text, 'ru') },
});

const toOptions = (dictionary) =>
  Object.freeze(Object.entries(dictionary).map(([value, { label }]) => ({ value, label })));

export const FILTER_OPTIONS = toOptions(FILTERS);
export const SORT_OPTIONS = toOptions(SORTS);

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

export const SAMPLE_TEXTS = Object.freeze([
  { text: 'Купить продукты', completed: false },
  { text: 'Сдать лабораторную по React', completed: false },
  { text: 'Позвонить маме', completed: true },
]);

export const createSampleTodos = () => {
  const now = Date.now();
  return SAMPLE_TEXTS.map(({ text, completed }, index) => ({
    ...createTodo(text, completed),
    createdAt: now + index,
  }));
};

export const addTodos = (todos, newTodos) => [...todos, ...newTodos];

export const addTodo = (todos, todo) => [...todos, todo];

export const toggleTodo = (todos, id) =>
  todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));

export const removeTodo = (todos, id) => todos.filter((todo) => todo.id !== id);

export const selectVisibleTodos = (todos, filterKey, sortKey) => {
  const filtered = todos.filter(FILTERS[filterKey].predicate);
  return [...filtered].sort(SORTS[sortKey].compare);
};

export const computeStats = (todos) => {
  const completed = todos.filter(FILTERS.completed.predicate).length;
  return {
    total: todos.length,
    active: todos.length - completed,
    completed,
  };
};
