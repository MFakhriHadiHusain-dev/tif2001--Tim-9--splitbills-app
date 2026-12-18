# Test Matrix — SplitBills Authentication

**Scope:** Client React — Login, Register, and shared validation utilities.  
**Owner:** DevOps & QA Specialist (Peran 3).

## A. Registrasi

| ID | Jenis | Skenario | Data uji | Hasil yang diharapkan |
|---|---|---|---|---|
| REG-01 | Positif | Registrasi dengan seluruh data valid | Nama, email valid, password >= 6, konfirmasi sama | Pesan registrasi berhasil |
| REG-02 | Negatif | Nama kosong | Nama kosong | Validasi menolak pengiriman |
| REG-03 | Negatif | Email tidak valid | `fakhri@` | Pesan format email tidak valid |
| REG-04 | Negatif | Password kurang dari 6 karakter | `12345` | Pesan minimal 6 karakter |
| REG-05 | Negatif | Konfirmasi password berbeda | Password `rahasia123`, konfirmasi `rahasia321` | Pesan konfirmasi tidak cocok |
| REG-06 | Edge case | Password tepat 6 karakter | `123456` | Lolos validasi panjang password |
| REG-07 | Edge case | Semua kolom kosong | String kosong | Pesan seluruh kolom wajib diisi |

## B. Login

| ID | Jenis | Skenario | Data uji | Hasil yang diharapkan |
|---|---|---|---|---|
| LOG-01 | Positif | Email dan password diisi | Email valid, password terisi | Form lolos validasi client |
| LOG-02 | Negatif | Email kosong | Email kosong | Pesan seluruh kolom harus diisi |
| LOG-03 | Negatif | Password kosong | Password kosong | Pesan seluruh kolom harus diisi |
| LOG-04 | Negatif | Format email salah | `bukan-email` | Pesan format email tidak valid |
| LOG-05 | Edge case | Email mengandung spasi | `fakhri hadi@example.com` | Validasi email menolak |

## C. Unit Test Otomatis

Unit test pada `tests/validation.test.ts` menguji fungsi `validateEmail` dan `validatePassword`, mencakup input valid, tidak valid, dan batas minimal password.

Jalankan dari folder `client`:

```bash
npm install
npm test
npm run lint
npm run format:check
```

## D. Catatan Batas Pengujian

Test validasi client tidak membuktikan autentikasi server berhasil. Pengujian integrasi API, database, dan token harus dilakukan terpisah pada backend. Login/Register pada halaman client yang saat ini hanya menampilkan status berhasil belum boleh dianggap sebagai autentikasi produksi.
