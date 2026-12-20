import useTodoController from './controller/useTodoController.js';
import TodoForm from './view/TodoForm.jsx';
import Filters from './view/Filters.jsx';
import Sorting from './view/Sorting.jsx';
import Stats from './view/Stats.jsx';
import TodoList from './view/TodoList.jsx';
import SampleLoader from './view/SampleLoader.jsx';

export default function App() {
  const {
    visibleTodos,
    stats,
    filter,
    sort,
    filterOptions,
    sortOptions,
    validate,
    addTask,
    loadSamples,
    toggleTask,
    deleteTask,
    changeFilter,
    changeSort,
  } = useTodoController();

  return (
    <main className="app">
      <h1 className="app__title">Список задач</h1>
      <TodoForm onAdd={addTask} validate={validate} />
      <SampleLoader onLoad={loadSamples} />
      <Stats total={stats.total} active={stats.active} completed={stats.completed} />
      <div className="app__controls">
        <Filters options={filterOptions} current={filter} onChange={changeFilter} />
        <Sorting options={sortOptions} current={sort} onChange={changeSort} />
      </div>
      <TodoList todos={visibleTodos} onToggle={toggleTask} onDelete={deleteTask} />
    </main>
  );
}
