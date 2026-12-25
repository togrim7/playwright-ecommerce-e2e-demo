const { test, expect } = require('@playwright/test');

const BASE_API_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Tests - Users CRUD', () => {
  test('GET - should fetch a list of users', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/users`);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('email');
  });

  test('GET - should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/users/9999`);

    expect(response.status()).toBe(404);
  });

  test('POST - should create a new user', async ({ request }) => {
    const newUser = {
      name: 'Marko Jankovic',
      username: 'mjankovic',
      email: 'marko.jankovic@example.com',
    };

    const response = await request.post(`${BASE_API_URL}/users`, {
      data: newUser,
    });

    expect(response.status()).toBe(201);

    const createdUser = await response.json();
    expect(createdUser).toMatchObject(newUser);
    expect(createdUser).toHaveProperty('id');
  });

  test('PUT - should update an existing user', async ({ request }) => {
    const updatedData = {
      name: 'Marko Updated',
      username: 'mjankovic_qa',
      email: 'marko.qa@example.com',
    };

    const response = await request.put(`${BASE_API_URL}/users/1`, {
      data: updatedData,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(updatedData.name);
    expect(body.username).toBe(updatedData.username);
  });

  test('DELETE - should delete a user', async ({ request }) => {
    const response = await request.delete(`${BASE_API_URL}/users/1`);

    expect(response.status()).toBe(200);
  });
});