import { useState } from 'react';
import {
  DEFAULT_FILTER,
  FILTER_OPTIONS,
  addTodo,
  computeStats,
  createTodo,
  removeTodo,
  selectVisibleTodos,
  toggleTodo,
  validateText,
} from '../model/todoModel.js';

export default function useTodoController() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState(DEFAULT_FILTER);

  const addTask = (text, completed) => {
    setTodos((prev) => addTodo(prev, createTodo(text, completed)));
  };

  const toggleTask = (id) => {
    setTodos((prev) => toggleTodo(prev, id));
  };

  const deleteTask = (id) => {
    setTodos((prev) => removeTodo(prev, id));
  };

  const changeFilter = (value) => setFilter(value);

  return {
    visibleTodos: selectVisibleTodos(todos, filter),
    stats: computeStats(todos),
    filter,
    filterOptions: FILTER_OPTIONS,
    validate: validateText,
    addTask,
    toggleTask,
    deleteTask,
    changeFilter,
  };
}
