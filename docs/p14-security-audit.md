# Audit Keamanan & Hardening Backend (Pertemuan 14)

- **Tanggal:** 16 Desember 2026
- **Branch:** `fix/server-security-hardening`
- **Target:** `server/` (Express + PostgreSQL)

## Sebelum

### Hasil `npm audit` (`server/`)
- **Critical:** 0
- **High:** 1 (`zod <4.6.6` — GHSA-mrhx-c7xc-m3w5: *Zod can exhaust memory while validating oversized constrained collections*)
- **Moderate:** 42
- **Total:** 43 vulnerabilities (42 moderate, 1 high)

### Hasil `npm test` (`server/`)
- **Test Suites:** 4 passed, 4 total
- **Tests:** 36 passed, 36 total
- **Status:** Lulus seluruhnya

---

## Perbaikan & Hardening yang Dilakukan

1. **Upgrade `zod` ke `4.6.7`** (menutup kerentanan High `GHSA-mrhx-c7xc-m3w5`) serta penyesuaian API Zod v4:
   - `server/src/middlewares/validate.js`: mengganti `result.error.errors.map(...)` menjadi `result.error.issues.map(...)`.
   - `server/src/modules/bills/bills.validation.js`: mengganti `{ invalid_type_error: ... }` menjadi `{ error: ... }` pada helper `positiveInt`.
2. **Hardening CORS Production** di `server/src/config/env.js`:
   - Menormalisasi `CORS_ORIGINS` dengan `.split(',').map((o) => o.trim()).filter(Boolean)`.
   - Menambahkan guard pada `NODE_ENV === 'production'`: melempar `Error('[config] CORS_ORIGINS tidak boleh berisi wildcard (*) pada production')` jika mengandung `*`, serta mencatat `console.warn` jika masih mengandung `localhost` atau `127.0.0.1`.
   - Terverifikasi dengan `$env:NODE_ENV='production'; $env:CORS_ORIGINS='*'; node -e "require('./src/config/env')"` yang melempar error sesuai ekspektasi.

---

## Sesudah

### Hasil `npm audit` (`server/`)
- **Critical:** 0
- **High:** 0
- **Moderate:** 42
- **Total:** 42 moderate severity vulnerabilities

### Hasil `npm test` (`server/`)
- **Test Suites:** 4 passed, 4 total
- **Tests:** 36 passed, 36 total
- **Status:** Lulus seluruhnya

### Catatan Tambahan Audit Keamanan
- **Temuan Moderate tersisa (42):** berasal dari rantai dependensi `@sentry/node` (`@opentelemetry/core`, `@opentelemetry/instrumentation-*`) serta dependensi development `jest` (`glob`) dan `nodemon` (`minimatch`). Perbaikannya memerlukan upgrade mayor (misalnya `@sentry/node@11.27.0` / perubahan mayor devDependencies) sehingga dijadwalkan terpisah.
- **Security headers:** `helmet()` sudah aktif di `server/src/app.js`.
- **Validasi input:** Skema validasi Zod `.strict()` terpasang pada seluruh body endpoint (`auth.validation.js` dan `bills.validation.js`).
- **Kebersihan repositori:** Riwayat commit bersih dari file `.env` maupun kunci rahasia (hanya berisi template `.env.example`).
