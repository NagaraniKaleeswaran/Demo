import handler from '../pages/api/poller';
import { createMocks } from 'node-mocks-http';

test('poller returns fake email classification', async () => {
  const { req, res } = createMocks({ method: 'GET' });
  // @ts-ignore
  await handler(req, res);
  expect(res._getStatusCode()).toBe(200);
  const data = JSON.parse(res._getData());
  expect(data.email.subject).toBe('Project update');
});
