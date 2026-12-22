'use strict';

/**
 * Boundary test registrasi: batas panjang password (8–72 karakter).
 * Repository di-mock, sehingga tidak memakai database.
 */

const request = require('supertest');
const app = require('../../src/app');

jest.mock('../../src/modules/auth/auth.repository', () => ({
  findByEmail: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
}));

const authRepo = require('../../src/modules/auth/auth.repository');

describe('POST /auth/register – batas panjang password', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    authRepo.findByEmail.mockResolvedValue(null);
    authRepo.create.mockResolvedValue({ id: 1, name: 'Andi', email: 'andi@test.com', role: 'user' });
  });

  test.each([
    [7, 400],
    [8, 201],
    [72, 201],
    [73, 400],
  ])('password %i karakter -> HTTP %i', async (length, status) => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Andi', email: 'andi@test.com', password: 'a'.repeat(length) });

    expect(res.status).toBe(status);
    expect(authRepo.create).toHaveBeenCalledTimes(status === 201 ? 1 : 0);
  });
});