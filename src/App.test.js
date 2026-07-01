import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio hero and main sections', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /christine/i })).toBeInTheDocument();
  expect(screen.getByText(/crafting interfaces with intention/i)).toBeInTheDocument();
  expect(screen.getByText(/selected work/i)).toBeInTheDocument();
});
