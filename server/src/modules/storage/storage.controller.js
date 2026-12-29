'use strict';

const asyncHandler = require('../../utils/asyncHandler');
const AppError = require('../../utils/AppError');
const storageService = require('./storage.service');

const uploadReceipt = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('Pilih file receipt terlebih dahulu.', 400);
  }
  const result = await storageService.uploadReceipt(req.user.id, req.file);
  res.status(201).json({
    success: true,
    message: 'Receipt berhasil diunggah.',
    data: result,
  });
});

const getReceiptUrl = asyncHandler(async (req, res) => {
  const signedUrl = await storageService.createReceiptUrl(req.user.id, req.params.fileName);
  res.json({
    success: true,
    message: 'Tautan receipt berhasil dibuat.',
    data: { signedUrl, expiresIn: 3600 },
  });
});

module.exports = { uploadReceipt, getReceiptUrl };
