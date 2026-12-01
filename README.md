# Diary App - Pertemuan 10: Authentication dan Authorization

Aplikasi Diary berbasis React Native dan Expo yang dikembangkan untuk praktikum mata kuliah Pemrograman Mobile Multiplatform. Pada pertemuan 10 ini diterapkan authentication dan authorization: register, login, hashing password, JWT, protected routes, penyimpanan token di perangkat, serta isolasi catatan berdasarkan pemiliknya.

## Disusun Oleh

- **Nama:** Muhamad Dikrulloh
- **NIM:** 2430511076
- **Kelas:** 5B

## Teknologi yang Digunakan

- **Frontend:** React Native, Expo SDK 58, Expo Router
- **State Management:** Redux Toolkit, React-Redux
- **Penyimpanan Token:** Expo SecureStore (native), state Redux (web)
- **Backend:** Node.js, Express 5, mysql2, bcryptjs, jsonwebtoken, cors, dotenv
- **Database:** MySQL / MariaDB (`diary_app10`)
- **Pengujian API:** Postman

## Fitur

- Register akun dengan validasi input dan email unik.
- Login menggunakan email dan password.
- Password disimpan sebagai hash bcrypt (cost 12), bukan teks asli.
- JWT HS256 dengan masa berlaku 1 jam.
- Middleware `requireAuth` untuk memverifikasi Bearer token.
- CRUD diary yang hanya dapat diakses pemilik catatan.
- Protected routes menggunakan `Stack.Protected` pada Expo Router.
- Token native disimpan di SecureStore; web menyimpan sesi di state Redux.
- Logout menghapus token dan mereset state Redux.
- Isolasi data: akun lain mendapat `404` saat mengakses diary milik pengguna lain.

## Struktur Direktori

```text
├── diary-app10/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── _layout.tsx
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   ├── (private)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   ├── create.tsx
│   │   │   ├── detail/[id].tsx
│   │   │   └── edit/[id].tsx
│   │   ├── _layout.tsx
│   │   └── +not-found.tsx
│   ├── src/
│   │   ├── api.ts
│   │   ├── authSlice.ts
│   │   ├── diarySlice.ts
│   │   ├── session.ts
│   │   ├── store.ts
│   │   └── ui.tsx
│   ├── .env.example
│   └── package.json
├── diary-api10/
│   ├── src/
│   │   ├── db.js
│   │   ├── auth.js
│   │   ├── diaries.js
│   │   └── server.js
│   ├── schema.sql
│   ├── .env.example
│   └── package.json
└── README.md
```

## Cara Menjalankan Project

### 1. Menyiapkan Database

1. Aktifkan MySQL/MariaDB (Laragon, XAMPP, atau MySQL Server).
2. Jalankan file `diary-api10/schema.sql` untuk membuat database `diary_app10` beserta tabel `users` dan `diaries`.

### 2. Menjalankan Backend

```bash
cd diary-api10
npm install
copy .env.example .env
```

Buka `diary-api10/.env`, lalu ganti `JWT_SECRET` dengan secret acak:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Sesuaikan `DB_USER` dan `DB_PASSWORD` dengan konfigurasi MySQL, kemudian jalankan:

```bash
npm run dev
```

Server berjalan di `http://localhost:3000`. Cek dengan membuka `http://localhost:3000/health`.

### 3. Menjalankan Aplikasi Mobile

```bash
cd diary-app10
npm install
copy .env.example .env
npx expo start -c
```

Sesuaikan `EXPO_PUBLIC_API_URL` pada `.env` dengan target pengujian:

| Target | Alamat API |
|---|---|
| Browser laptop | `http://localhost:3000` |
| Android emulator | `http://10.0.2.2:3000` |
| HP fisik | `http://IP-LAPTOP:3000` |

Untuk HP fisik, pastikan HP dan laptop berada pada Wi-Fi yang sama dan port `3000` diizinkan oleh firewall.

## Endpoint API

| Method | Endpoint | Autentikasi | Keterangan |
|---|---|---|---|
| `GET` | `/health` | Tidak | Cek koneksi server dan database |
| `POST` | `/api/auth/register` | Tidak | Membuat akun baru |
| `POST` | `/api/auth/login` | Tidak | Login dan mendapatkan JWT |
| `GET` | `/api/auth/me` | Bearer token | Mengambil profil pengguna |
| `GET` | `/api/diaries` | Bearer token | Mengambil diary milik pengguna |
| `POST` | `/api/diaries` | Bearer token | Menambah diary |
| `GET` | `/api/diaries/:id` | Bearer token | Mengambil detail diary |
| `PUT` | `/api/diaries/:id` | Bearer token | Mengubah diary |
| `DELETE` | `/api/diaries/:id` | Bearer token | Menghapus diary |

## Catatan Keamanan

- File `.env` tidak di-commit. Gunakan `.env.example` sebagai template.
- `JWT_SECRET` harus berupa string acak minimal 32 karakter.
- Jangan membagikan token atau password asli.
- Backend membatasi data menggunakan `WHERE user_id = ?`, bukan hanya proteksi di tampilan.
- Konfigurasi CORS terbuka hanya untuk praktikum lokal, bukan untuk produksi.
