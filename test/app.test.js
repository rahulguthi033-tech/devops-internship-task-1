const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../app');

test('Home page should return HTTP 200', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.match(response.text, /Welcome to DevOps Internship Task 1/);
});

test('Health endpoint should return UP', async () => {
    const response = await request(app).get('/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'UP');
});
