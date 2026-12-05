PRAKTIKUM BASIS DATA — CRUD SISTEM INFORMASI PERPUSTAKAAN


Nama: Salsabila Syakira

NIM: 26091397163

Kelas: 2026Inter

---

DESKRIPSI PROYEK

Repository ini berisi hasil pengerjaan tugas Praktikum Basis Data dengan tema Sistem Informasi Perpustakaan.

Proyek ini dibuat untuk menerapkan konsep CRUD (Create, Read, Update, Delete) dalam pengelolaan data perpustakaan menggunakan tiga bahasa pemrograman, yaitu PHP Native, Python Flask, dan JavaScript.

Setiap implementasi memiliki fitur pengelolaan data sesuai dengan bahasa pemrograman dan teknologi yang digunakan. Aplikasi PHP mencakup pengelolaan data buku, anggota, serta transaksi peminjaman dan pengembalian. Sementara itu, aplikasi Python Flask dan JavaScript berfokus pada pengelolaan data buku.

---

TUJUAN PROYEK

1. Memahami konsep CRUD dalam pengelolaan basis data.
2. Mengimplementasikan proses tambah, tampil, edit, dan hapus data.
3. Menerapkan penggunaan bahasa pemrograman PHP, Python, dan JavaScript.
4. Memahami hubungan antara aplikasi dengan database MySQL.
5. Mengembangkan aplikasi sederhana berbasis web dengan tema perpustakaan.

---

STRUKTUR REPOSITORY

praktikum-basis-data-crud/
│
├── dokumentasi-crud/
│   ├── Dokumentasi PHP
│   ├── Dokumentasi Python Flask
│   └── Dokumentasi JavaScript
│
├── perpus-php/
│   ├── assets/
│   │   └── css/
│   │       └── style.css
│   ├── buku/
│   │   ├── index.php
│   │   ├── _form.php
│   │   ├── tambah.php
│   │   ├── edit.php
│   │   └── hapus.php
│   ├── config/
│   │   └── config.php
│   ├── includes/
│   │   └── functions.php
│   ├── peminjaman/
│   │   ├── index.php
│   │   ├── tambah.php
│   │   ├── kembalikan.php
│   │   └── hapus.php
│   └── index.php
│
├── perpus-flask/
│   ├── app.py
│   ├── templates/
│   │   ├── index.html
│   │   ├── tambah.html
│   │   └── edit.html
│   └── requirements.txt
│
├── perpus-javascript/
│   ├── index.html
│   └── script.js
│
├── db_perpustakaan.sql
└── README.md

---

TEKNOLOGI YANG DIGUNAKAN

1. PHP Native — digunakan untuk membangun aplikasi pengelolaan perpustakaan.
2. Python Flask — framework Python untuk membangun aplikasi CRUD berbasis web.
3. JavaScript — digunakan untuk membuat aplikasi CRUD interaktif melalui browser.
4. HTML — digunakan untuk menyusun struktur halaman aplikasi.
5. CSS — digunakan untuk mengatur tampilan halaman aplikasi.
6. MySQL — digunakan sebagai sistem manajemen basis data.
7. XAMPP — digunakan untuk menjalankan Apache dan MySQL.
8. phpMyAdmin — digunakan untuk mengelola database MySQL.
9. Visual Studio Code — digunakan sebagai editor kode program.

---

FITUR APLIKASI

1. PHP Native

Aplikasi perpustakaan berbasis PHP memiliki fitur:

- Menampilkan data buku.
- Menambahkan data buku.
- Mengedit data buku.
- Menghapus data buku.
- Mengelola data anggota.
- Menampilkan data peminjaman.
- Menambahkan transaksi peminjaman.
- Memproses pengembalian buku.
- Memperbarui stok buku berdasarkan transaksi peminjaman dan pengembalian.

2. Python Flask

Aplikasi pengelolaan data buku menggunakan Python Flask memiliki fitur:

- Menampilkan daftar buku.
- Menambahkan data buku.
- Mengedit data buku.
- Menghapus data buku.
- Menghubungkan aplikasi dengan database MySQL.

3. JavaScript

Aplikasi pengelolaan data buku menggunakan JavaScript memiliki fitur:

- Menampilkan daftar buku.
- Menambahkan data buku.
- Mengedit data buku.
- Menghapus data buku.

Catatan: Aplikasi JavaScript menggunakan penyimpanan data sementara di memori halaman browser dan belum terhubung dengan database MySQL.

---

DATABASE

Database yang digunakan pada aplikasi PHP dan Python adalah "db_perpustakaan".

Database menggunakan MySQL dan dikelola melalui phpMyAdmin.

Tabel yang digunakan meliputi:

1. Tabel buku — menyimpan informasi data buku, seperti ID buku, judul, dan stok.
2. Tabel anggota — menyimpan informasi anggota perpustakaan.
3. Tabel peminjaman — menyimpan informasi transaksi peminjaman dan pengembalian buku.

File database "db_perpustakaan.sql" merupakan hasil ekspor database yang dapat digunakan untuk dokumentasi dan proses impor database.

---

CARA MENJALANKAN APLIKASI

1. PHP Native

1. Jalankan Apache dan MySQL melalui XAMPP.
2. Letakkan folder "perpus-php" di dalam folder "htdocs".
3. Pastikan konfigurasi database pada "config/config.php" sudah sesuai.
4. Buka browser.
5. Akses alamat "http://localhost:8080/perpus-php/".

2. Python Flask

1. Buka folder "perpus-flask" melalui Visual Studio Code.
2. Aktifkan virtual environment.
3. Install dependensi menggunakan perintah "pip install -r requirements.txt".
4. Pastikan MySQL aktif dan konfigurasi database sudah sesuai.
5. Jalankan aplikasi dengan perintah "python app.py".
6. Buka browser dan akses "http://127.0.0.1:5000".

3. JavaScript

1. Buka folder "perpus-javascript" melalui Visual Studio Code.
2. Buka file "index.html".
3. Jalankan file menggunakan browser.
4. Aplikasi dapat digunakan untuk mencoba fitur CRUD.

---

DOKUMENTASI

Dokumentasi proyek disimpan dalam folder "dokumentasi-crud" dan mencakup tiga bagian berikut:

1. Dokumentasi PHP

Berisi screenshot dokumentasi aplikasi perpustakaan berbasis PHP, meliputi pengelolaan data buku, data anggota, transaksi peminjaman, dan pengembalian buku.

2. Dokumentasi Python Flask

Berisi screenshot dokumentasi aplikasi pengelolaan data buku menggunakan Python Flask, meliputi proses menampilkan, menambahkan, mengedit, dan menghapus data buku.

3. Dokumentasi JavaScript

Berisi screenshot dokumentasi aplikasi pengelolaan data buku menggunakan JavaScript, meliputi proses menampilkan, menambahkan, mengedit, dan menghapus data buku.

Setiap bagian dokumentasi dilengkapi dengan screenshot hasil pengerjaan dan pengujian fitur aplikasi masing-masing.

---

PENUTUP

Proyek Sistem Informasi Perpustakaan ini dibuat sebagai bentuk penerapan materi Praktikum Basis Data.

Melalui proyek ini, konsep CRUD diimplementasikan menggunakan tiga bahasa pemrograman, yaitu PHP Native, Python Flask, dan JavaScript. Pengerjaan proyek ini memberikan pemahaman mengenai pengelolaan data, penggunaan database, serta pengembangan aplikasi berbasis web.
