'use strict';

const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');
const AppError = require('../../utils/AppError');
const env = require('../../config/env');

const SIGNED_URL_TTL_SECONDS = 60 * 60;
const EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

let supabaseClient;

function getStorageClient() {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) {
    throw new AppError('Cloud Storage belum dikonfigurasi. Atur SUPABASE_URL dan SUPABASE_SERVICE_KEY.', 503);
  }
  if (!supabaseClient) {
    supabaseClient = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return supabaseClient;
}

function getBucket() {
  return getStorageClient().storage.from(env.SUPABASE_BUCKET);
}

async function uploadReceipt(userId, file) {
  if (!userId || !file || !file.buffer) {
    throw new AppError('File receipt wajib diunggah.', 400);
  }
  const extension = EXTENSIONS[file.mimetype];
  if (!extension) {
    throw new AppError('Format file harus JPG, PNG, atau WEBP.', 400);
  }

  const fileName = `${crypto.randomUUID()}.${extension}`;
  const filePath = `${userId}/${fileName}`;
  const { error } = await getBucket().upload(filePath, file.buffer, {
    contentType: file.mimetype,
    upsert: false,
  });
  if (error) {
    throw new AppError('Gagal mengunggah file ke Cloud Storage.', 502);
  }

  const signedUrl = await createReceiptUrl(userId, fileName);
  return { path: filePath, fileName, signedUrl };
}

async function createReceiptUrl(userId, fileName) {
  if (!userId || !fileName || fileName.includes('/') || fileName.includes('..')) {
    throw new AppError('Lokasi file tidak valid.', 400);
  }
  const filePath = `${userId}/${fileName}`;
  const { data, error } = await getBucket().createSignedUrl(filePath, SIGNED_URL_TTL_SECONDS);
  if (error || !data || !data.signedUrl) {
    throw new AppError('Gagal membuat tautan akses file.', 502);
  }
  return data.signedUrl;
}

module.exports = { uploadReceipt, createReceiptUrl };
