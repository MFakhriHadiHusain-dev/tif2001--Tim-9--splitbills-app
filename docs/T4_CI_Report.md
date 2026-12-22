# Laporan T4 – Otomasi Unit Testing & GitHub Actions CI

## Identitas
- Aplikasi: SplitBills App
- Peran: Mahasiswa 3 – DevOps & QA Specialist
- Branch: `feat/t4-ci-quality-gate`
- Pull Request: [PR #26](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/pull/26)

## Implementasi
1. Memformat ulang `client/app/utils/validation.ts` dan `client/tests/validation.test.mjs`.
2. Menambahkan enam skenario unit test Client untuk validasi email dan password.
3. Menyiapkan workflow `.github/workflows/ci.yml` dengan dua job terpisah:
   - Client: instalasi dependensi, pemeriksaan format Prettier, dan unit test.
   - Server: instalasi dependensi, ESLint, dan unit/integration test.
4. Menempatkan pengujian split bill Server di `server/tests/split.test.js` dan menyesuaikannya dengan aturan ESLint.
5. Menambahkan pemicu workflow untuk pull request ke `main`, push ke `main`/branch tugas, dan pemicu manual.

## Hasil pemeriksaan CI
Run GitHub Actions #38 pada commit `acaa6893ad8eff5714d8cc0ea200f644493d11c0` (22 Desember 2026) berstatus **Success**.
- **Client - lint and unit tests:** Success.
- **Server - lint and unit/integration tests:** Success.

Dengan demikian, pemeriksaan format Client, unit test Client, ESLint Server, dan unit/integration test Server berhasil pada commit tersebut.

## Perlindungan branch main
Repository memiliki ruleset aktif bernama `protect-main-1` yang menargetkan `refs/heads/main`. Ruleset tersebut mewajibkan pull request dan satu approval, tetapi pemeriksaan terbaru menunjukkan belum ada aturan required status checks di dalam ruleset.
Koneksi GitHub yang tersedia tidak memberikan izin untuk mengubah ruleset/branch protection. Pemilik repository perlu mengedit ruleset tersebut melalui **Settings → Rules → Rulesets → protect-main-1**, lalu menambahkan aturan **Require status checks to pass** dan memilih:
- `Client - lint and unit tests`
- `Server - lint and unit/integration tests`

Setelah disimpan, verifikasi bahwa kedua pemeriksaan tercantum sebagai required checks pada ruleset `main`.

## Kesimpulan
Implementasi CI untuk Client dan Server telah berhasil dijalankan pada commit yang tercantum di atas. Ruleset perlindungan `main` sudah aktif untuk mewajibkan pull request dan approval, tetapi required status checks masih perlu ditambahkan oleh pemilik/admin repository. Jangan menganggap quality gate sudah lengkap sebelum kedua check diwajibkan pada ruleset.
