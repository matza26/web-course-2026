import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FILTER,
  DEFAULT_SORT,
  FILTER_OPTIONS,
  SORT_OPTIONS,
  addTodo,
  addTodos,
  computeStats,
  createSampleTodos,
  createTodo,
  removeTodo,
  selectVisibleTodos,
  toggleTodo,
  validateText,
} from '../model/todoModel.js';
import { loadTodos, saveTodos } from '../model/todoStorage.js';

export default function useTodoController() {
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [sort, setSort] = useState(DEFAULT_SORT);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTask = useCallback((text, completed) => {
    setTodos((prev) => addTodo(prev, createTodo(text, completed)));
  }, []);

  const loadSamples = useCallback(() => {
    setTodos((prev) => addTodos(prev, createSampleTodos()));
  }, []);

  const toggleTask = useCallback((id) => {
    setTodos((prev) => toggleTodo(prev, id));
  }, []);

  const deleteTask = useCallback((id) => {
    setTodos((prev) => removeTodo(prev, id));
  }, []);

  const changeFilter = useCallback((value) => setFilter(value), []);
  const changeSort = useCallback((value) => setSort(value), []);

  const visibleTodos = useMemo(() => selectVisibleTodos(todos, filter, sort), [todos, filter, sort]);
  const stats = useMemo(() => computeStats(todos), [todos]);

  return {
    visibleTodos,
    stats,
    filter,
    sort,
    filterOptions: FILTER_OPTIONS,
    sortOptions: SORT_OPTIONS,
    validate: validateText,
    addTask,
    loadSamples,
    toggleTask,
    deleteTask,
    changeFilter,
    changeSort,
  };
}
