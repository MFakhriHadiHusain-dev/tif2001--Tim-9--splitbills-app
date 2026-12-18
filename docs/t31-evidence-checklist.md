# Checklist Bukti Pengumpulan T31/T32

Nama: Muhammad Fakhri Hadi Husain  
NPM: 2413020116  
Peran: DevOps & QA Specialist (Peran 3)  
Branch: `chore/devops-lint-setup`

## Bukti yang perlu diambil dari GitHub dan terminal

| No. | Bukti | Lokasi / cara mengambil |
|---|---|---|
| 1 | Struktur folder | VS Code Explorer atau GitHub branch `chore/devops-lint-setup`; tampilkan `client/eslint.config.mjs`, `client/.prettierrc.json`, `client/tests/`, `docs/test_matrix.md` |
| 2 | Konfigurasi ESLint | Buka `client/eslint.config.mjs` |
| 3 | Konfigurasi Prettier | Buka `client/.prettierrc.json` |
| 4 | Test suite | Buka `client/tests/validation.test.ts` |
| 5 | Matriks pengujian | Buka `docs/test_matrix.md` |
| 6 | Hasil linter dan format | Terminal folder `client`: `npm run lint` dan `npm run format:check` |
| 7 | Hasil unit test | Terminal folder `client`: `npm test` |
| 8 | Conventional Commits | Tab Commits pada PR #25 |
| 9 | Pull Request dan issue | PR #25, pastikan bagian body memuat `Closes #24` |
| 10 | Peer Code Review | PR rekan tim #16, tab Files changed, tampilkan dua komentar inline |
| 11 | Tanggapan review | Jika rekan membalas komentar, ambil screenshot thread balasan. Jangan membuat balasan palsu. |

## Catatan

- Ambil screenshot langsung dari aplikasi/terminal setelah perintah benar-benar dijalankan.
- Jangan mengedit angka hasil test atau membuat screenshot seolah-olah perintah telah berhasil jika belum dijalankan.
- PR #25 masih harus menunggu hasil GitHub Actions dan review/merge sesuai aturan tim.
- Komentar inline pada PR #16 adalah saran teknis yang sudah dikirim; tanggapan reviewer baru dapat dibuktikan setelah ada balasan.
