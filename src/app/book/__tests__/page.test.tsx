import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookPage from '../page';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useSearchParams: () => ({
    get: () => '',
  }),
}));

describe('Booking Page', () => {
  it('should enable the current date in the calendar', () => {
    render(<BookPage />);

    // Open the calendar
    fireEvent.click(screen.getByText('Pick a date'));

    const today = new Date();
    const today_date = today.getDate().toString();
    const calendar_today_button = screen.getByText(today_date);

    // Check if today's date is not disabled
    expect(calendar_today_button).not.toHaveAttribute('disabled');
  });
});