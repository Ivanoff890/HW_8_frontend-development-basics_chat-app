import { render, screen } from '@testing-library/react';
import App from './App';

test('renders chat app', () => {
  render(<App />);
  const sidebarElement = screen.getAllByText(/Работа/i)[0];
  expect(sidebarElement).toBeInTheDocument();
});