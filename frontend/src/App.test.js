import { render, screen } from '@testing-library/react';
import App from './App';

test('renders nexus ai shell title', () => {
  render(<App />);
  const titleElement = screen.getByText(/NEXUS AI SHELL/i);
  expect(titleElement).toBeInTheDocument();
});
