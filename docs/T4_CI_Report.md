# Laporan T4 – Otomasi Unit Testing & GitHub Actions CI

## Identitas
- Aplikasi: SplitBills App
- Peran: Mahasiswa 3 – DevOps & QA Specialist
- Branch: `feat/t4-ci-quality-gate`
- Pull Request: [PR #26](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/pull/26)

## Implementasi
1. Memformat ulang `client/app/utils/validation.ts` dan `client/tests/validation.test.mjs`.
2. Menambahkan enam skenario unit test Client untuk validasi email dan password.
3. Menyiapkan workflow `.github/workflows/ci.yml` dengan dua job:
   - Client: instalasi dependensi, pemeriksaan format Prettier, dan unit test.
   - Server: instalasi dependensi, ESLint, dan unit/integration test.
4. Menempatkan pengujian split bill Server di `server/tests/split.test.js` dan menyesuaikannya dengan aturan ESLint.
5. Workflow berjalan pada pull request ke `main`, push ke `main`/branch tugas, dan pemicu manual.

## Hasil pemeriksaan CI
GitHub Actions **Run #46** pada commit kode `7f3566d4052f71b8493346cf68ef71ed7e0844ce` (26 Desember 2026) berstatus **Success**:
- **Client - lint and unit tests:** Success. Langkah Prettier dan unit test selesai berhasil.
- **Server - lint and unit/integration tests:** Success. Langkah ESLint dan unit/integration test selesai berhasil.

[Detail Run #46](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/actions/runs/51905456292).

Setelah Run #46, terdapat commit dokumentasi saja untuk memperbarui laporan T4 dan menambahkan referensi L11. Perubahan dokumentasi tersebut tidak mengubah kode aplikasi atau workflow CI. Run #46 adalah bukti pengujian untuk commit kode di atas; workflow belum dijalankan ulang pada commit dokumentasi terbaru.

## Perlindungan branch main
Ruleset aktif `protect-main-1` menargetkan `refs/heads/main` dan memiliki aturan:
- Pull request wajib sebelum merge.
- Minimal satu approval.
- Required status check `Client - lint and unit tests`.
- Required status check `Server - lint and unit/integration tests`.
- Penghapusan branch dan force push dibatasi.

Dengan konfigurasi tersebut, kedua pemeriksaan CI telah menjadi syarat sebelum perubahan dapat digabungkan ke `main`.

## Status Pull Request #26
PR #26 berjudul **T4: Automasi Unit Testing & GitHub Actions CI**, dari branch `feat/t4-ci-quality-gate` ke `main`. Saat pemeriksaan laporan ini disusun, PR masih berstatus **Open** dan belum di-merge. Run #46 berhasil pada commit kode sebelumnya; PR masih memerlukan proses review/approval sesuai ruleset.

## Referensi
Daftar referensi L11 tersedia pada [docs/REFERENSI_L11.md](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/blob/feat/t4-ci-quality-gate/docs/REFERENSI_L11.md).

## Kesimpulan
Implementasi CI untuk Client dan Server berhasil pada commit kode yang diuji oleh Run #46. Ruleset perlindungan `main` telah mewajibkan kedua status check, pull request, dan minimal satu approval. PR #26 tetap menunggu proses review sebelum dapat digabungkan.
