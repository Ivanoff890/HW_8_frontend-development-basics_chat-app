import { render, screen, fireEvent } from '@testing-library/react';
import { Sidebar } from './Sidebar.jsx';

const mockChats = [
  { id: '1', name: 'Работа' },
  { id: '2', name: 'Личное' },
  { id: '3', name: 'Проект Альфа' },
];

describe('Sidebar', () => {
  it('поиск фильтрует чаты по названию', () => {
    render(<Sidebar chats={mockChats} onDelete={jest.fn()} onSelect={jest.fn()} />);
    const searchInput = screen.getByPlaceholderText(/поиск чатов/i);

    fireEvent.change(searchInput, { target: { value: 'Проект' } });

    expect(screen.getByText('Проект Альфа')).toBeInTheDocument();
    expect(screen.queryByText('Работа')).not.toBeInTheDocument();
    expect(screen.queryByText('Личное')).not.toBeInTheDocument();
  });

  it('при пустом поиске отображаются все чаты', () => {
    render(<Sidebar chats={mockChats} onDelete={jest.fn()} onSelect={jest.fn()} />);
    const searchInput = screen.getByPlaceholderText(/поиск чатов/i);

    fireEvent.change(searchInput, { target: { value: '' } });

    expect(screen.getByText('Работа')).toBeInTheDocument();
    expect(screen.getByText('Личное')).toBeInTheDocument();
    expect(screen.getByText('Проект Альфа')).toBeInTheDocument();
  });

  it('при нажатии кнопки удаления появляется запрос на подтверждение', () => {
    window.confirm = jest.fn(() => true);
    const mockOnDelete = jest.fn();

    render(<Sidebar chats={mockChats} onDelete={mockOnDelete} onSelect={jest.fn()} />);
    const deleteButtons = screen.getAllByRole('button', { name: /удалить/i });
    fireEvent.click(deleteButtons[0]);

    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });
});