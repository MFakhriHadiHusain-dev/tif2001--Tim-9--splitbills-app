'use strict';

const AppError = require('../utils/AppError');

/**
 * Middleware RBAC: hanya meloloskan role yang diizinkan.
 * Dipasang setelah verifyToken.
 */
module.exports = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Autentikasi diperlukan', 401));
  }
  if (!allowedRoles.includes(req.user.role)) {
    return next(new AppError('Anda tidak memiliki hak akses', 403));
  }
  return next();
};