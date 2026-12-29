'use strict';

const { Router } = require('express');
const verifyToken = require('../../middlewares/verifyToken');
const upload = require('../../middlewares/upload');
const storageController = require('./storage.controller');

const router = Router();

router.use(verifyToken);
router.post('/receipts', upload, storageController.uploadReceipt);
router.get('/receipts/:fileName', storageController.getReceiptUrl);

module.exports = router;
