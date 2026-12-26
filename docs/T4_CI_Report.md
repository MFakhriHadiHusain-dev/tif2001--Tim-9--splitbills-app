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
GitHub Actions **Run #41** pada commit `3018a7610e34e35eda1e6f383c19f68e50133e4a` (22 Desember 2026) berstatus **Success**:
- **Client - lint and unit tests:** Success.
- **Server - lint and unit/integration tests:** Success.

[Detail Run #41](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/actions/runs/51024861052).

Dengan demikian, pemeriksaan format Client, unit test Client, ESLint Server, serta unit/integration test Server berhasil pada commit PR #26 tersebut.

## Perlindungan branch main
Ruleset aktif `protect-main-1` menargetkan `refs/heads/main` dan memiliki aturan:
- Pull request wajib sebelum merge.
- Minimal satu approval.
- Required status check `Client - lint and unit tests`.
- Required status check `Server - lint and unit/integration tests`.
- Penghapusan branch dan force push dibatasi.

Dengan konfigurasi tersebut, kedua pemeriksaan CI telah menjadi syarat sebelum perubahan dapat digabungkan ke `main`.

## Status Pull Request #26
PR #26 berjudul **T4: Automasi Unit Testing & GitHub Actions CI**, dari branch `feat/t4-ci-quality-gate` ke `main`. Saat pemeriksaan laporan ini disusun, PR masih berstatus **Open** dan belum di-merge. Kedua job CI pada head commit PR berstatus berhasil. PR masih memerlukan proses review/approval sesuai ruleset.

## Kesimpulan
Pemeriksaan otomatis Client dan Server berhasil dijalankan pada PR #26. Perlindungan branch `main` juga telah mewajibkan kedua status check, disertai pull request dan minimal satu approval. PR #26 tetap menunggu proses review sebelum dapat digabungkan.
