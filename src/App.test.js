import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the app header and note input', () => {
  render(<App />);
  expect(screen.getByText(/keep note/i, { selector: 'h1' })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/take a note/i)).toBeInTheDocument();
});
