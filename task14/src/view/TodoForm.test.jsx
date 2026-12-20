import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from './TodoForm.jsx';
import { validateText } from '../model/todoModel.js';

describe('TodoForm', () => {
  it('рендерит поле ввода и кнопку', () => {
    render(<TodoForm onAdd={vi.fn()} validate={validateText} />);
    expect(screen.getByLabelText('Текст задачи')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  it('вызывает onAdd с текстом и типом задачи', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} validate={validateText} />);
    await userEvent.type(screen.getByLabelText('Текст задачи'), 'Купить молоко');
    await userEvent.selectOptions(screen.getByLabelText('Тип задачи'), 'completed');
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(onAdd).toHaveBeenCalledWith('Купить молоко', true);
    expect(screen.getByLabelText('Текст задачи')).toHaveValue('');
  });

  it('показывает ошибку и не вызывает onAdd для пустого текста', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} validate={validateText} />);
    await userEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('Текст задачи не может быть пустым');
  });
});
