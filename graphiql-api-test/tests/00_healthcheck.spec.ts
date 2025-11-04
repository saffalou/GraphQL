import { test, expect } from '@playwright/test';

test.skip('GraphQL health check', async ({ request }) => {
  const endpoint = 'https://countries.trevorblades.com/';

  const query = `
    {
      country(code: "AU") {
        name
        capital
        currency
      }
    }
  `;

  const res = await request.post(endpoint, {
    data: { query },
    headers: { 'content-type': 'application/json' }
  });

  expect(res.status(), 'HTTP status should be 200').toBe(200);

  const body = await res.json();

  expect(body.errors).toBeUndefined();
  expect(body.data).toBeDefined();
  expect(body.data.country.name).toBe('Australia');
});
