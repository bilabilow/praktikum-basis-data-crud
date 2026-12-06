# SISTEM INFORMASI PERPUSTAKAAN - JAVASCRIPT

## Identitas
- Nama: Salsabila Syakira
- NIM: 26091397163
- Kelas: 2026Inter

## Deskripsi
Proyek ini merupakan aplikasi sistem informasi perpustakaan sederhana yang dibuat menggunakan JavaScript, Node.js, Express, dan MySQL.

Aplikasi digunakan untuk mengelola data buku perpustakaan melalui fitur CRUD (Create, Read, Update, Delete).

## Teknologi yang Digunakan
- JavaScript
- Node.js
- Express.js
- MySQL
- HTML
- CSS (tampilan dasar)
- Visual Studio Code
- XAMPP dan phpMyAdmin

## Struktur Folder
```text
perpus-javascript/
├── config/
│   └── db.js
├── routes/
│   └── buku.js
├── public/
│   ├── index.html
│   └── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Database
Nama database: `db_perpustakaan`

Nama tabel: `buku`

Kolom tabel:
- id_buku
- judul
- pengarang
- penerbit
- tahun_terbit
- stok

## Fitur Aplikasi
1. Menampilkan seluruh data buku.
2. Menambahkan data buku.
3. Mengedit data buku.
4. Menghapus data buku.
5. Menghubungkan aplikasi dengan database MySQL.

## Cara Menjalankan Aplikasi

1. Pastikan Node.js sudah terinstal.
2. Jalankan Apache dan MySQL melalui XAMPP.
3. Pastikan database `db_perpustakaan` sudah tersedia.
4. Buka folder proyek melalui Visual Studio Code.
5. Buka terminal pada folder proyek.
6. Jalankan perintah:

```bash
npm install
```

7. Jalankan aplikasi dengan perintah:

```bash
npm start
```

8. Buka browser dan akses:

```text
http://localhost:3000
```

## Hasil Pengujian
Pengujian CRUD telah dilakukan dengan hasil:

- Read: Berhasil menampilkan data buku dari database.
- Create: Berhasil menambahkan data buku.
- Update: Berhasil mengedit data buku.
- Delete: Berhasil menghapus data buku.

Seluruh fitur CRUD berhasil dijalankan dan terhubung dengan database MySQL.

## Dokumentasi
Screenshot hasil pengujian aplikasi disertakan sebagai bukti pelaksanaan pengujian CRUD.