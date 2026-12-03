import useTodoController from './controller/useTodoController.js';
import TodoForm from './view/TodoForm.jsx';
import Filters from './view/Filters.jsx';
import Stats from './view/Stats.jsx';
import TodoList from './view/TodoList.jsx';

export default function App() {
  const {
    visibleTodos,
    stats,
    filter,
    filterOptions,
    validate,
    addTask,
    toggleTask,
    deleteTask,
    changeFilter,
  } = useTodoController();

  return (
    <main className="app">
      <h1 className="app__title">Список задач</h1>
      <TodoForm onAdd={addTask} validate={validate} />
      <Stats total={stats.total} active={stats.active} completed={stats.completed} />
      <div className="app__controls">
        <Filters options={filterOptions} current={filter} onChange={changeFilter} />
      </div>
      <TodoList todos={visibleTodos} onToggle={toggleTask} onDelete={deleteTask} />
    </main>
  );
}
