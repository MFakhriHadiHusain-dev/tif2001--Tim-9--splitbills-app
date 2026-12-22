# Laporan T4 – Otomasi Unit Testing & GitHub Actions CI

## Identitas
- Aplikasi: SplitBills App
- Peran: Mahasiswa 3 – DevOps & QA Specialist
- Branch: `feat/t4-ci-quality-gate`
- Pull Request: [PR #26](https://github.com/MFakhriHadiHusain-dev/tif2001--Tim-9--splitbills-app/pull/26)

## Implementasi
1. Memformat ulang `client/app/utils/validation.ts` dan `client/tests/validation.test.mjs`.
2. Menyiapkan enam unit test Client untuk validasi email dan password.
3. Workflow `.github/workflows/ci.yml` memiliki dua job terpisah:
   - Client: instalasi dependensi, pemeriksaan Prettier, dan unit test.
   - Server: instalasi dependensi, ESLint, dan unit/integration test.
4. Memindahkan pengujian split bill Server ke `server/tests/split.test.js` agar sesuai dengan pola pencarian Jest dan konfigurasi ESLint.
5. Menambahkan blok kurung kurawal pada kondisi `if` di unit test Server agar sesuai aturan ESLint.

## Hasil pemeriksaan CI
Pada run sebelumnya (21 Desember 2026), kedua job gagal:
- Client: pemeriksaan Prettier menemukan format yang belum sesuai pada dua file Client; unit test belum dijalankan karena langkah format gagal.
- Server: ESLint menemukan masalah pada file pengujian Server yang saat itu berada di lokasi yang tidak sesuai; unit test Server belum dijalankan karena langkah lint gagal.

Perbaikan telah dikomit ke branch `feat/t4-ci-quality-gate`. Status CI setelah perbaikan harus dikonfirmasi dari run terbaru pada tab Actions/PR #26. Jangan menyatakan CI lulus sebelum kedua job menunjukkan status **Success**.

## Branch protection
Pengaturan branch protection untuk `main` belum dapat diverifikasi atau diubah melalui koneksi GitHub yang digunakan karena akses API branch protection ditolak (HTTP 403). Pemilik/admin repository perlu membuka **Settings → Branches → Add branch protection rule**, memilih pola `main`, lalu mengaktifkan:
- Require a pull request before merging.
- Require status checks to pass before merging.
- Memilih status checks `Client - lint and unit tests` dan `Server - lint and unit/integration tests`.
- (Opsional sesuai kebijakan tim) Require approvals before merging.

## Kesimpulan
Struktur pemeriksaan otomatis Client dan Server telah disiapkan, dua file format Client telah diperbarui, dan file unit test Server telah ditempatkan pada direktori yang dikenali konfigurasi pengujian. Status akhir CI dan aktivasi branch protection tetap perlu diverifikasi pada GitHub sebelum PR digabungkan.
