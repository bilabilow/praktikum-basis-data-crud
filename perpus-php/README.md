Aplikasi Perpustakaan - PHP

Identitas Pengembang

- Nama: Salsabila Syakira
- NIM: 26091397163
- Kelas: 2026Inter

Deskripsi

Aplikasi Perpustakaan PHP merupakan aplikasi berbasis web untuk mengelola data perpustakaan. Aplikasi ini dibuat menggunakan PHP dan MySQL dengan koneksi database menggunakan PDO.

Teknologi yang Digunakan

- PHP
- MySQL
- HTML
- CSS
- Bootstrap
- XAMPP

Fitur Aplikasi

1. Data Buku: Menampilkan, menambahkan, mengedit, menghapus, dan mencari data buku.
2. Data Anggota: Mengelola data anggota perpustakaan.
3. Data Peminjaman: Mengelola transaksi peminjaman dan pengembalian buku.
4. Database: Menyimpan data aplikasi menggunakan MySQL.

Struktur Folder

perpus-php/
├── anggota/
│   ├── index.php
│   ├── form.php
│   ├── tambah.php
│   ├── edit.php
│   └── hapus.php
├── aset/
├── buku/
│   ├── index.php
│   ├── tambah.php
│   ├── edit.php
│   └── hapus.php
├── config/
│   └── config.php
├── includes/
│   ├── header.php
│   ├── footer.php
│   └── functions.php
├── peminjaman/
│   ├── index.php
│   ├── tambah.php
│   ├── kembalikan.php
│   └── hapus.php
└── index.php

Database

- Nama database: "db_perpustakaan"
- DBMS: MySQL
- Koneksi: PDO

Database menggunakan tabel:

- "buku"
- "anggota"
- "peminjaman"

Cara Menjalankan Aplikasi

1. Simpan folder "perpus-php" di dalam direktori "htdocs".

2. Jalankan Apache dan MySQL melalui XAMPP.

3. Pastikan database "db_perpustakaan" sudah tersedia di phpMyAdmin.

4. Sesuaikan konfigurasi database pada "config/config.php".

5. Buka browser dan akses:
   
   "http://localhost:8080/perpus-php/"

Pengujian

Pengujian dilakukan pada fitur pengelolaan data buku, anggota, peminjaman, dan pengembalian buku.

Hasil pengujian didokumentasikan dalam folder "dokumentasi-crud/Dokumentasi PHP".

Status

Aplikasi dikembangkan untuk memenuhi tugas praktikum Basis Data CRUD.