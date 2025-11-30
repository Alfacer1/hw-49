import React, { useState, useEffect } from 'react';

const USER_API_URL = 'https://jsonplaceholder.typicode.com/users/1';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(USER_API_URL);
        
        if (!response.ok) {
          throw new Error('Помилка завантаження даних користувача.');
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div data-testid="loading-indicator">Завантаження даних...</div>;
  }

  if (error) {
    return <div data-testid="error-message">Помилка: {error} Спробуйте ще раз.</div>;
  }

  return (
    <div data-testid="user-profile">
      <h2>Профіль користувача</h2>
      {user && (
        <>
          <p><strong>Ім'я:</strong> {user.name}</p>
          <p><strong>Нікнейм:</strong> {user.username}</p>
          <p><strong>Електронна пошта:</strong> {user.email}</p>
          <p><strong>Телефон:</strong> {user.phone}</p>
        </>
      )}
    </div>
  );
};

export default UserProfile;