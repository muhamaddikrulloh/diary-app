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

## Tugas 30.1 — Authentication dan Authorization

Bagian ini berisi dokumentasi pengujian sesuai Tugas 30.1: dua akun dengan dua diary per akun, screenshot register/login, CRUD, percobaan akses lintas akun yang ditolak, logout, serta penjelasan konsep authentication, authorization, hashing, enkripsi, dan penggunaan `WHERE user_id`.

> Data pada screenshot adalah data demonstrasi dengan password uji, bukan kredensial asli.

### Akun dan Data Pengujian

| Akun | Nama | Email | Jumlah Diary |
|---|---|---|---|
| A | Muhamad Dikrulloh | `muhamad@example.com` | 2 |
| B | Siti Rahma | `siti@example.com` | 2 |

**Diary akun A**

1. 😊 Belajar Authentication — 2026-11-30
2. 📚 Review Materi Pertemuan 9 — 2026-11-29

**Diary akun B**

1. 🌿 Jurnal Pagi — 2026-11-30
2. ☕ Evaluasi Harian — 2026-11-28

### 1. Screenshot Register dan Login

Akun A dan akun B dibuat melalui halaman register. Setelah register berhasil, pengguna diarahkan ke halaman login. Login yang valid menghasilkan JWT yang dipakai untuk mengakses endpoint diary.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/01-register-akun-a.png" width="210" alt="Register akun A"><br>
      <sub><b>Register akun A</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/02-register-akun-b.png" width="210" alt="Register akun B"><br>
      <sub><b>Register akun B</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/03-login-akun-a.png" width="210" alt="Login akun A"><br>
      <sub><b>Login akun A</b></sub>
    </td>
  </tr>
</table>

### 2. Screenshot CRUD

CRUD dilakukan pada akun A dengan urutan: membuat diary, membaca daftar dan detail, mengubah isi diary, lalu menghapus satu diary. Screenshot terakhir menunjukkan daftar setelah penghapusan, yaitu tinggal satu diary.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/04-home-akun-a.png" width="210" alt="Daftar diary akun A"><br>
      <sub><b>Read — daftar diary</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/05-create.png" width="210" alt="Form tambah diary"><br>
      <sub><b>Create — tambah diary</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/06-detail.png" width="210" alt="Detail diary"><br>
      <sub><b>Read — detail diary</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/07-edit.png" width="210" alt="Form edit diary"><br>
      <sub><b>Update — edit diary</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/08-delete.png" width="210" alt="Konfirmasi hapus diary"><br>
      <sub><b>Delete — konfirmasi hapus</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="screenshots/tugas-30-1/09-home-setelah-hapus.png" width="210" alt="Daftar diary setelah dihapus"><br>
      <sub><b>Setelah delete — sisa 1 diary</b></sub>
    </td>
  </tr>
</table>

### 3. Percobaan Akses Lintas Akun yang Ditolak

Pengujian dilakukan dengan memakai token milik akun B untuk mengakses diary akun A (id `3`). Backend menolak percobaan tersebut dengan status `404 Not Found` dan pesan `Diary tidak ada`, baik saat membaca detail maupun saat menghapus. Screenshot diambil langsung dari aplikasi Postman desktop.

<table>
  <tr>
    <td align="center">
      <img src="screenshots/tugas-30-1/11-postman-list-akun-b.png" width="100%" alt="Daftar diary akun B"><br>
      <sub><b>GET /api/diaries dengan token akun B — hanya 2 diary miliknya (id 5 dan 6)</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/tugas-30-1/12-postman-baca-ditolak.png" width="100%" alt="Baca diary akun A ditolak"><br>
      <sub><b>GET /api/diaries/3 dengan token akun B → 404 Not Found</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/tugas-30-1/13-postman-hapus-ditolak.png" width="100%" alt="Hapus diary akun A ditolak"><br>
      <sub><b>DELETE /api/diaries/3 dengan token akun B → 404 Not Found</b></sub>
    </td>
  </tr>
</table>

Status **404** dipakai agar akun lain tidak bisa membedakan diary yang tidak ada dengan diary yang dimiliki pengguna lain.

### 4. Screenshot Logout

Logout menghapus token dari SecureStore dan mereset state Redux. Setelah logout, pengguna dikembalikan ke halaman login dan tidak bisa membuka route privat.

<p align="center">
  <img src="screenshots/tugas-30-1/10-logout.png" width="230" alt="Halaman login setelah logout"><br>
  <sub><b>Kembali ke halaman login setelah logout</b></sub>
</p>

### 5. Penjelasan

#### Authentication vs Authorization

**Authentication** adalah proses membuktikan identitas pengguna. Pada aplikasi ini, authentication terjadi saat register dan login. Password diperiksa dengan `bcrypt.compare`, lalu server menerbitkan JWT yang berisi identitas pengguna. Token tersebut dikirim pada header `Authorization: Bearer <token>` dan diverifikasi oleh middleware `requireAuth`.

**Authorization** adalah proses menentukan apa yang boleh dilakukan setelah identitas pengguna diketahui. Setelah token valid, backend tetap memeriksa kepemilikan data. Akun B boleh membaca dan mengubah diary miliknya sendiri, tetapi tidak boleh mengakses diary akun A. Karena itu, request dari akun B ke diary akun A ditolak dengan `404`.

Dengan demikian, authentication menjawab pertanyaan **"siapa pengguna ini?"**, sedangkan authorization menjawab **"apa yang boleh dilakukan pengguna ini?"**.

#### Hashing vs Enkripsi

**Hashing** adalah proses satu arah. Nilai asli tidak bisa dikembalikan dari hasil hash. Pada aplikasi ini, password disimpan sebagai hash bcrypt dengan salt dan cost 12 pada kolom `password_hash`. Saat login, password yang dikirim dibandingkan dengan hash menggunakan `bcrypt.compare`, bukan didekripsi.

**Enkripsi** adalah proses dua arah. Data diubah menggunakan kunci dan bisa dikembalikan ke bentuk asli jika kunci tersedia. Enkripsi dipakai ketika data memang perlu dibaca lagi, misalnya pada koneksi HTTPS. Password tidak disimpan dengan enkripsi karena aplikasi tidak perlu mengetahui isi password asli; yang dibutuhkan hanya verifikasi kecocokan.

Kesimpulannya, password harus di-hash, bukan dienkripsi, dan JWT ditandatangani (signed), bukan dienkripsi.

#### Mengapa `WHERE user_id` Diperlukan?

Kolom `user_id` pada tabel `diaries` menghubungkan setiap diary dengan pemiliknya. Setiap query diary membatasi data berdasarkan `user_id`:

- Daftar diary: `WHERE user_id = ?`
- Detail, update, dan delete: `WHERE id = ? AND user_id = ?`

Tanpa kondisi tersebut, pengguna yang sudah login bisa mengakses seluruh diary di database hanya dengan menebak atau mengubah `id` pada URL. Membatasi tampilan di aplikasi saja tidak cukup karena endpoint API tetap bisa dipanggil langsung, misalnya melalui Postman.

`WHERE user_id` mencegah **IDOR (Insecure Direct Object Reference)** dan **horizontal privilege escalation**, yaitu pengguna biasa mengakses data pengguna lain pada level yang sama. Backend juga mengembalikan `404` agar akun lain tidak mengetahui apakah diary tersebut benar-benar ada atau milik pengguna lain.

## Struktur Direktori

```text
├── screenshots/
│   └── tugas-30-1/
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
