import { test, expect } from '@playwright/test';

const EMPLOYEES_ENDPOINT = '/web/index.php/api/v2/directory/employees';

test('API rejects requests without authentication', async ({ request }) => {
  const response = await request.get(EMPLOYEES_ENDPOINT);

  expect(response.status()).toBe(401);
  expect(response.headers()['content-type']).toContain('application/json');
});

test('API redirects requests with an invalid authentication token to login', async ({ request }) => {
  const response = await request.get(EMPLOYEES_ENDPOINT, {
    headers: {
      Authorization: 'Bearer invalid_test_token',
    },
    maxRedirects: 0,
  });

  expect(response.status()).toBe(302);

  const location = response.headers()['location'];

  expect(location).toBeTruthy();
  expect(location).toContain('/web/index.php/auth/login');
});

test('API rejects unsupported HTTP methods', async ({ request }) => {
  const response = await request.delete(EMPLOYEES_ENDPOINT, {
    maxRedirects: 0,
  });

  expect(response.status()).toBe(405);
});