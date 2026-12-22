'use strict';

const requireRole = require('../../src/middlewares/requireRole');

const run = (user) => {
  const next = jest.fn();
  requireRole('admin')({ user }, {}, next);
  return next;
};

describe('requireRole', () => {
  it('meloloskan admin', () => {
    expect(run({ id: 1, role: 'admin' })).toHaveBeenCalledWith();
  });

  it('menolak user biasa dengan 403', () => {
    expect(run({ id: 2, role: 'user' })).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 403 }),
    );
  });

  it('menolak request tanpa user dengan 401', () => {
    expect(run(undefined)).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 401 }),
    );
  });
});