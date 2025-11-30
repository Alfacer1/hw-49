import { http, HttpResponse } from 'msw';

const USER_API_URL = 'https://jsonplaceholder.typicode.com/users/1';

export const handlers = [
  http.get(USER_API_URL, () => {
    return HttpResponse.json({
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031 x56442'
    }, { status: 200 });
  }),
  
  http.get('https://jsonplaceholder.typicode.com/users/999', () => {
    return HttpResponse.text('Not Found', { status: 404 });
  }),
];