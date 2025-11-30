import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import UserProfile from './UserProfile'; 

const USER_API_URL = 'https://jsonplaceholder.typicode.com/users/1';

test('1. should display loading indicator initially', () => {
  render(<UserProfile />);
  expect(screen.getByTestId('loading-indicator')).toHaveTextContent(/Завантаження даних/i);
});

test('2. should display user data on successful fetch', async () => {
  render(<UserProfile />);
  
  await waitFor(() => {
    expect(screen.getByText(/Leanne Graham/i)).toBeInTheDocument();
    expect(screen.getByText(/Bret/i)).toBeInTheDocument();
    expect(screen.getByText(/Sincere@april.biz/i)).toBeInTheDocument();
  }, { timeout: 3000 });
  
  expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
});

test('3. should display error message on failed fetch (status 500)', async () => {
  server.use(
    http.get(USER_API_URL, () => {
      return HttpResponse.json({}, { status: 500 }); 
    })
  );

  render(<UserProfile />);

  await waitFor(() => {
    const errorMessage = screen.getByTestId('error-message');
    expect(errorMessage).toBeInTheDocument();
    expect(errorMessage).toHaveTextContent(/Помилка: Помилка завантаження даних користувача/i);
  }, { timeout: 3000 });

});