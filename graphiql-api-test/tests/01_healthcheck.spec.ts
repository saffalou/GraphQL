// tests/00_healthcheck.spec.ts
import { test, expect } from '@playwright/test';

const endpoint = 'https://countries.trevorblades.com/';

const query = `
  query ($code: ID!) {
    country(code: $code) {
      name
      capital
      currency
    }
  }
`;

test('GraphQL health check - Australia', async ({ request }) => {
  const variables = { code: 'AU' };

  const res = await request.post(endpoint, {
    data: { query, variables },
    headers: { 'content-type': 'application/json' }
  });

  expect(res.status(), 'HTTP status should be 200').toBe(200);

  const body = await res.json();

  console.log(JSON.stringify(body, null, 2));

  expect(body.errors).toBeUndefined();
  expect(body.data).toBeDefined();
  expect(body.data.country.name).toBe('Australia');
  expect(body.data.country.capital).toBe('Canberra');
  expect(body.data.country.currency).toContain('AUD');

});

test('GraphQL health check - New Zealand', async ({ request }) => {
  const variables = { code: 'NZ' };

  const res = await request.post(endpoint, {
    data: { query, variables },
    headers: { 'content-type': 'application/json' }
  });

  expect(res.status(), 'HTTP status should be 200').toBe(200);

  const body = await res.json();

  console.log(JSON.stringify(body, null, 2));

  expect(body.errors).toBeUndefined();
  expect(body.data).toBeDefined();
  expect(body.data.country.name).toBe('New Zealand');
  expect(body.data.country.capital).toBe('Wellington');
  expect(body.data.country.currency).toContain('NZD');

});
