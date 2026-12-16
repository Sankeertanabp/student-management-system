import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('GET /api/health returns service status', async () => {
  const response = await request(app).get('/api/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
});

test('unknown API route returns JSON 404', async () => {
  const response = await request(app).get('/api/not-a-route');
  assert.equal(response.status, 404);
  assert.match(response.body.message, /Route not found/);
});

test('registration rejects invalid email before database access', async () => {
  const response = await request(app).post('/api/auth/register').send({
    name: 'Test User', email: 'not-an-email', password: 'password123'
  });
  assert.equal(response.status, 400);
});
