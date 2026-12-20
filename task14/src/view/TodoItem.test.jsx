import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from './TodoItem.jsx';

const renderItem = (props) =>
  render(
    <ul>
      <TodoItem
        id="abc"
        text="Сделать лабу"
        completed={false}
        createdAt={Date.now()}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        {...props}
      />
    </ul>,
  );

describe('TodoItem', () => {
  it('вызывает onDelete с id задачи', async () => {
    const onDelete = vi.fn();
    renderItem({ onDelete });
    await userEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onDelete).toHaveBeenCalledWith('abc');
  });

  it('вызывает onToggle с id задачи', async () => {
    const onToggle = vi.fn();
    renderItem({ onToggle });
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('abc');
  });
});
