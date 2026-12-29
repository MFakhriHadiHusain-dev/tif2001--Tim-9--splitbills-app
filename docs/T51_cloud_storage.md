# T51 – Implementasi Cloud Storage (Peran 3: DevOps & QA)

## Kondisi awal repository
Backend telah memiliki dependency `@supabase/supabase-js`, konfigurasi environment `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, dan `SUPABASE_BUCKET`, serta middleware Multer yang menerima JPG, PNG, dan WEBP dengan batas 2 MB. Namun, belum ada service dan endpoint yang menghubungkan file upload ke Supabase Storage.

## Implementasi pada branch T51
- Service: `server/src/modules/storage/storage.service.js`.
- Controller: `server/src/modules/storage/storage.controller.js`.
- Route: `server/src/modules/storage/storage.routes.js`.
- Unit test: `server/tests/unit/storage.service.test.js`.
- Endpoint upload: `POST /api/v1/storage/receipts` (JWT, multipart field `receipt`).
- Endpoint tautan file: `GET /api/v1/storage/receipts/:fileName` (JWT).
- File ditempatkan pada folder berdasarkan ID pengguna; URL dibuat sebagai signed URL dengan masa berlaku 1 jam.
- Jenis file dibatasi JPG, PNG, WEBP dan ukuran maksimal 2 MB melalui Multer.

## Konfigurasi environment
Salin `server/.env.example` menjadi `.env` lokal dan isi:
```env
SUPABASE_URL=https://PROJECT_REF.supabase.co
SUPABASE_SERVICE_KEY=ISI_SERVICE_ROLE_KEY_DI_ENV_LOKAL
SUPABASE_BUCKET=receipts
```
Jangan commit `.env` atau membagikan service-role key. Simpan key pada secret/environment variable di platform deployment.

## Konfigurasi Supabase Dashboard
1. Buat project Supabase, lalu buka Storage.
2. Buat bucket bernama `receipts`. Bucket dapat dibuat private karena API mengembalikan signed URL.
3. Simpan Project URL dan service-role key pada environment backend.
4. Karena upload/download dilakukan oleh backend, browser tidak mengakses Storage API secara langsung; CORS browser untuk bucket tidak diperlukan untuk alur server-to-server ini. Jika kelak client mengakses Storage langsung, atur allowed origins sesuai domain aplikasi, jangan gunakan wildcard untuk produksi.
5. Jangan membuat policy publik atau mengekspos service-role key di Client.

## Pengujian
Jalankan dari folder `server`:
```bash
npm test -- --runInBand tests/unit/storage.service.test.js
npm run lint
```
Pengujian unit menggunakan mock Supabase agar tidak memerlukan akun cloud sungguhan. Pengujian integrasi nyata perlu dilakukan setelah bucket dan environment variable aktif.

## Batas verifikasi
Pembuatan bucket di akun Supabase dan pengujian upload nyata belum dapat dilakukan dari repository karena kredensial project Supabase tidak tersedia. Setelah konfigurasi dilakukan oleh pemilik project, lakukan uji upload melalui endpoint dengan JWT valid, lalu uji pengambilan signed URL.
