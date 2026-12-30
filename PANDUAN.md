# Bookshelf API

Proyek ini adalah submission **Bookshelf API** untuk kelas Belajar Back-End Pemula dengan JavaScript. Bookshelf API adalah REST API sederhana untuk mengelola data buku (menambah, melihat, mengubah, dan menghapus) yang dibangun dengan Node.js dan Express. Data disimpan di memori server (array JavaScript), sehingga data akan hilang saat server dimatikan.

## Teknologi

- Node.js (ES Modules)
- Express 5
- nanoid (pembuat id unik)
- cors
- ESLint dengan style guide `eslint-config-dicodingacademy`

## Prasyarat

- Node.js versi 24 untuk mengikuti lingkungan pengujian
- npm (terpasang otomatis bersama Node.js)

## Cara Menjalankan

1. Masuk ke folder proyek:

   ```bash
   cd bookshelf-api
   ```

2. Pasang dependensi:

   ```bash
   npm ci
   ```

3. Jalankan server:

   ```bash
   npm run start
   ```

   Server berjalan di `http://localhost:9000`.

4. (Opsional) Mode development dengan nodemon, server otomatis restart saat kode berubah:

   ```bash
   npm run start-dev
   ```

## Script yang Tersedia

| Perintah | Fungsi |
|----------|--------|
| `npm run start` | Menjalankan server dengan `node` pada port 9000 |
| `npm run start-dev` | Menjalankan server dengan `nodemon` untuk development |
| `npm run lint` | Menjalankan ESLint (sama dengan `npx eslint .`) |

## Endpoint

| Method | URL | Fungsi |
|--------|-----|--------|
| `POST` | `/books` | Menyimpan buku baru |
| `GET` | `/books` | Menampilkan seluruh buku |
| `GET` | `/books/{bookId}` | Menampilkan detail buku |
| `PUT` | `/books/{bookId}` | Mengubah data buku |
| `DELETE` | `/books/{bookId}` | Menghapus buku |

### Body Request (POST dan PUT)

```json
{
  "name": "Buku A",
  "year": 2010,
  "author": "John Doe",
  "summary": "Lorem ipsum dolor sit amet",
  "publisher": "Dicoding Indonesia",
  "pageCount": 100,
  "readPage": 25,
  "reading": false
}
```

## Pemeriksaan Kode (ESLint)

```bash
npx eslint .
```

Perbaikan otomatis untuk masalah gaya penulisan:

```bash
npx eslint . --fix
```

## Struktur Proyek

```
.
├── src
│   ├── books.js       # Penyimpanan data buku di memori
│   ├── handlers.js    # Logika setiap endpoint
│   ├── routes.js      # Definisi route
│   └── server.js      # Konfigurasi dan menjalankan server (port 9000)
├── eslint.config.mjs  # Konfigurasi ESLint
├── package.json
└── README.md
```
