import '@testing-library/jest-dom';
import { server } from './mocks/server';

// Налаштування msw для тестів
beforeAll(() => server.listen()); // Запускаємо мок-сервер
afterEach(() => server.resetHandlers()); // Скидаємо хендлери після кожного тесту
afterAll(() => server.close()); // Зупиняємо мок-сервер