// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders jettychain title', () => {
    render(<App />);
    const titleElement = screen.getByText(/jettychain/i);
    expect(titleElement).toBeInTheDocument();
});
