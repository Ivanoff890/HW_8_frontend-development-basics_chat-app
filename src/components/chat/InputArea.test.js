import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InputArea } from './InputArea.jsx';

describe('InputArea', () => {
  it('кнопка заблокирована при пустом поле', () => {
    const mockSend = jest.fn();
    render(<InputArea onSend={mockSend} />);

    const button = screen.getByRole('button', { name: /отправить/i });
    expect(button).toBeDisabled();
  });

  it('при клике на кнопку вызывается onSend с текстом', async () => {
    const mockSend = jest.fn();
    render(<InputArea onSend={mockSend} />);

    const input = screen.getByPlaceholderText(/введите сообщение/i);
    const button = screen.getByRole('button', { name: /отправить/i });

    await userEvent.type(input, 'Привет');
    fireEvent.click(button);

    expect(mockSend).toHaveBeenCalledWith('Привет');
  });

  it('при нажатии Enter вызывается onSend', async () => {
    const mockSend = jest.fn();
    render(<InputArea onSend={mockSend} />);

    const input = screen.getByPlaceholderText(/введите сообщение/i);
    await userEvent.type(input, 'Привет{Enter}');

    expect(mockSend).toHaveBeenCalledWith('Привет');
  });
});