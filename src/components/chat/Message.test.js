import { render, screen } from '@testing-library/react';
import { Message } from './Message.jsx';

describe('Message', () => {
  it('при variant="user" содержит текст и класс', () => {
    render(<Message text="Привет" variant="user" />);

    expect(screen.getByText('Привет')).toBeInTheDocument();
    expect(screen.getByTestId('message')).toHaveClass('message-user');
  });

  it('при variant="assistant" содержит текст и класс', () => {
    render(<Message text="Здравствуйте" variant="assistant" />);

    expect(screen.getByText('Здравствуйте')).toBeInTheDocument();
    expect(screen.getByTestId('message')).toHaveClass('message-assistant');
  });

  it('кнопка копирования есть только для assistant', () => {
    const { rerender } = render(<Message text="Привет" variant="user" />);
    expect(screen.queryByRole('button', { name: /копировать/i })).not.toBeInTheDocument();

    rerender(<Message text="Привет" variant="assistant" />);
    expect(screen.getByRole('button', { name: /копировать/i })).toBeInTheDocument();
  });
});