'use strict';

process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_SERVICE_KEY = 'test-service-role-key';
process.env.SUPABASE_BUCKET = 'receipts';

jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(),
}));

describe('storage.service', () => {
  let storageService;
  let upload;
  let createSignedUrl;
  let createClient;

  beforeEach(() => {
    jest.resetModules();
    ({ createClient } = require('@supabase/supabase-js'));
    upload = jest.fn().mockResolvedValue({ error: null });
    createSignedUrl = jest.fn().mockResolvedValue({
      data: { signedUrl: 'https://example.supabase.co/storage/signed/receipt' },
      error: null,
    });
    createClient.mockReturnValue({
      storage: {
        from: jest.fn().mockReturnValue({ upload, createSignedUrl }),
      },
    });
    storageService = require('../../src/modules/storage/storage.service');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('uploads an allowed image into the authenticated user folder', async () => {
    const result = await storageService.uploadReceipt('user-123', {
      buffer: Buffer.from('image'),
      mimetype: 'image/png',
    });

    expect(upload).toHaveBeenCalledWith(
      expect.stringMatching(/^user-123\/[0-9a-f-]+\.png$/i),
      expect.any(Buffer),
      { contentType: 'image/png', upsert: false },
    );
    expect(result.path).toMatch(/^user-123\//);
    expect(result.signedUrl).toContain('https://');
  });

  test('rejects unsupported file types', async () => {
    await expect(
      storageService.uploadReceipt('user-123', {
        buffer: Buffer.from('file'),
        mimetype: 'application/pdf',
      }),
    ).rejects.toMatchObject({ statusCode: 400 });
    expect(upload).not.toHaveBeenCalled();
  });

  test('creates a signed URL only inside the authenticated user folder', async () => {
    const url = await storageService.createReceiptUrl('user-123', 'receipt.png');
    expect(createSignedUrl).toHaveBeenCalledWith('user-123/receipt.png', 3600);
    expect(url).toContain('https://');
  });

  test('rejects path traversal in file names', async () => {
    await expect(
      storageService.createReceiptUrl('user-123', '../other-user/secret.png'),
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  test('returns a storage error when Supabase upload fails', async () => {
    upload.mockResolvedValueOnce({ error: new Error('storage unavailable') });
    await expect(
      storageService.uploadReceipt('user-123', {
        buffer: Buffer.from('image'),
        mimetype: 'image/jpeg',
      }),
    ).rejects.toMatchObject({ statusCode: 502 });
  });
});
