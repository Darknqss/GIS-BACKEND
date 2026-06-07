# Beauty GIS Backend

Backend REST API untuk Sistem Informasi Geografis (GIS) rumpun Kecantikan, menggunakan Node.js, Express, dan Supabase Database.

## Persyaratan
- Node.js terinstall
- Supabase project dengan skema database yang sudah ada

## Cara Install
1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Install dependency:
   ```bash
   npm install
   ```

## Cara Buat `.env`
1. Copy file `.env.example` ke `.env`:
   ```bash
   cp .env.example .env
   ```
2. Isi `.env` dengan kredensial Supabase Anda. Gunakan nilai dari `.env` root sebelumnya yang sudah dikonfigurasi:
   ```env
   PORT=3000
   SUPABASE_URL=https://rbqousstouupudzpmnqo.supabase.co
   SUPABASE_ANON_KEY=...
   JWT_SECRET=...
   JWT_EXPIRES_IN=7d
   ```

## Cara Run Backend
Untuk development (menggunakan nodemon):
```bash
npm run dev
```
Backend akan berjalan di `http://localhost:3000`.

## Cara Register / Login
Anda dapat melakukan registrasi melalui endpoint `/api/auth/register` dengan mengirimkan body `name`, `email`, dan `password`.
Setelah mendaftar, lakukan login via endpoint `/api/auth/login`. Hasil login akan memberikan JWT Token. Token ini dipakai dengan header `Authorization: Bearer <token>`.

## Cara Membuat Admin
Karena registrasi API akan selalu menghasilkan user dengan role `user`, untuk mengubah seseorang menjadi admin, Anda harus mengupdate data di Supabase (misal via dashboard web Supabase/SQL Editor):
```sql
UPDATE public.users SET role = 'admin' WHERE email = 'admin@example.com';
```

## Cara Import Postman
1. Buka aplikasi Postman.
2. Klik tombol **Import**.
3. Pilih file `backend/postman/beauty_gis_collection.json` dan `backend/postman/beauty_gis_environment.json`.
4. Pastikan untuk mengaktifkan environment `Beauty GIS Local` di pojok kanan atas Postman.

## Cara Testing Endpoint
1. Jalankan `npm run dev`.
2. Di Postman, buka collection `Beauty GIS Collection`.
3. Buka folder `Auth` > klik `Register` lalu kirim request.
4. Klik `Login`, setelah berhasil, Postman akan otomatis menyimpan token ke variabel `{{token}}`.
5. Anda bisa mulai mengetes endpoint lain seperti `Category`, `Type`, `Object`, dan `Photo`. Beberapa endpoint hanya bisa diakses oleh admin, pastikan Anda menggunakan token dari akun yang sudah di-set rolenya menjadi `admin` di database.
