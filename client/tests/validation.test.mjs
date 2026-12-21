import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, validatePassword } from '../app/utils/validation.ts';

test('email valid dengan format standar', () => {
  assert.equal(validateEmail('andi@example.com'), true);
});

test('email tidak valid ditolak', () => {
  assert.equal(validateEmail('andi-example.com'), false);
});

test('password minimal enam karakter diterima', () => {
  assert.equal(validatePassword('rahasia123'), true);
});

test('password kurang dari enam karakter ditolak', () => {
  assert.equal(validatePassword('12345'), false);
});

test('email kosong ditolak', () => {
  assert.equal(validateEmail(''), false);
});

test('password kosong ditolak', () => {
  assert.equal(validatePassword(''), false);
});
