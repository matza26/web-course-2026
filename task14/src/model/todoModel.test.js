import {
  MAX_TEXT_LENGTH,
  computeStats,
  removeTodo,
  selectVisibleTodos,
  toggleTodo,
  validateText,
} from './todoModel.js';

const todos = [
  { id: '1', text: 'Купить хлеб', completed: false, createdAt: 1 },
  { id: '2', text: 'Апельсины', completed: true, createdAt: 3 },
  { id: '3', text: 'Вымыть посуду', completed: false, createdAt: 2 },
];

const ids = (list) => list.map((todo) => todo.id);

describe('selectVisibleTodos', () => {
  it('возвращает активные задачи, сначала новые', () => {
    expect(ids(selectVisibleTodos(todos, 'active', 'newest'))).toEqual(['3', '1']);
  });

  it('сортирует все задачи по алфавиту А→Я', () => {
    expect(selectVisibleTodos(todos, 'all', 'alphaAsc').map((todo) => todo.text)).toEqual([
      'Апельсины',
      'Вымыть посуду',
      'Купить хлеб',
    ]);
  });

  it('сортирует по алфавиту Я→А и сначала старые', () => {
    expect(ids(selectVisibleTodos(todos, 'all', 'alphaDesc'))).toEqual(['1', '3', '2']);
    expect(ids(selectVisibleTodos(todos, 'all', 'oldest'))).toEqual(['1', '3', '2']);
  });

  it('возвращает пустой массив, если завершённых задач нет', () => {
    const activeOnly = todos.filter((todo) => !todo.completed);
    expect(selectVisibleTodos(activeOnly, 'completed', 'newest')).toEqual([]);
  });

  it('не мутирует исходный массив', () => {
    const original = [...todos];
    selectVisibleTodos(todos, 'all', 'alphaAsc');
    expect(todos).toEqual(original);
  });
});

describe('computeStats', () => {
  it('считает всего, оставшиеся и выполненные', () => {
    expect(computeStats(todos)).toEqual({ total: 3, active: 2, completed: 1 });
  });

  it('возвращает нули для пустого списка', () => {
    expect(computeStats([])).toEqual({ total: 0, active: 0, completed: 0 });
  });
});

describe('toggleTodo и removeTodo', () => {
  it('переключает выполнение только у нужной задачи', () => {
    const result = toggleTodo(todos, '1');
    expect(result[0].completed).toBe(true);
    expect(result[1]).toBe(todos[1]);
    expect(todos[0].completed).toBe(false);
  });

  it('удаляет задачу по id', () => {
    expect(ids(removeTodo(todos, '2'))).toEqual(['1', '3']);
  });
});

describe('validateText', () => {
  it('принимает корректный текст', () => {
    expect(validateText('Сделать лабу')).toBe('');
  });

  it('отклоняет пустой текст и текст из пробелов', () => {
    expect(validateText('')).toBe('Текст задачи не может быть пустым');
    expect(validateText('   ')).toBe('Текст задачи не может быть пустым');
  });

  it('отклоняет слишком длинный текст', () => {
    expect(validateText('а'.repeat(MAX_TEXT_LENGTH + 1))).toBe(
      `Текст задачи не должен превышать ${MAX_TEXT_LENGTH} символов`,
    );
  });
});
