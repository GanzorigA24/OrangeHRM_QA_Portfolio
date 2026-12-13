import { test, expect } from '@playwright/test';

test('API rejects requests without authentication', async ({ request }) => {
  const response = await request.get(
    '/web/index.php/api/v2/directory/employees'
  );

  // Verify the request is rejected.
  expect(response.status()).toBe(401);

  // Verify the response uses JSON.
  expect(response.headers()['content-type']).toContain('application/json');
});

test('API redirects requests with an invalid authentication token to login', async ({ request }) => {
  const response = await request.get(
    '/web/index.php/api/v2/directory/employees',
    {
      headers: {
        Authorization: 'Bearer invalid_test_token',
      },
      maxRedirects: 0,
    }
  );

  expect(response.status()).toBe(302);
  expect(response.headers()['location']).toContain('/web/index.php/auth/login');
});

test('API rejects unsupported HTTP methods', async ({ request }) => {
  const response = await request.delete(
    '/web/index.php/api/v2/directory/employees',
    {
      maxRedirects: 0,
    }
  );

  expect(response.status()).toBe(405);
});