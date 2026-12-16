'use strict';

require('dotenv').config();

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
  CORS_ORIGINS: (process.env.CORS_ORIGINS || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  SUPABASE_URL: process.env.SUPABASE_URL || '',
  SUPABASE_SERVICE_KEY: process.env.SUPABASE_SERVICE_KEY || '',
  SUPABASE_BUCKET: process.env.SUPABASE_BUCKET || 'receipts',
  SENTRY_DSN: process.env.SENTRY_DSN || '',
};

if (!env.DATABASE_URL) {
  // eslint-disable-next-line no-console
  console.warn('[config] DATABASE_URL tidak diset – koneksi DB akan gagal');
}
if (!env.JWT_SECRET) {
  // eslint-disable-next-line no-console
  console.warn('[config] JWT_SECRET tidak diset – autentikasi akan gagal');
}
if (env.NODE_ENV === 'production') {
  if (env.CORS_ORIGINS.includes('*')) {
    throw new Error('[config] CORS_ORIGINS tidak boleh berisi wildcard (*) pada production');
  }
  if (env.CORS_ORIGINS.some((o) => o.includes('localhost') || o.includes('127.0.0.1'))) {
    // eslint-disable-next-line no-console
    console.warn('[config] CORS_ORIGINS mengandung localhost/127.0.0.1 pada production');
  }
}

module.exports = env;
