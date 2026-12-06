APLIKASI PERPUSTAKAAN - PYTHON FLASK

Identitas Pengembang

- Nama: Salsabila Syakira
- NIM: 26091397163
- Kelas: 2026Inter

Deskripsi

Aplikasi Perpustakaan Python Flask merupakan aplikasi berbasis web yang dibuat untuk mengelola data buku perpustakaan. Aplikasi ini menggunakan Python Flask sebagai framework dan MySQL sebagai basis data.

Teknologi yang Digunakan

- Python
- Flask
- MySQL
- MySQL Connector
- HTML
- XAMPP

Fitur Aplikasi

1. Menampilkan data buku.
2. Menambahkan data buku.
3. Mengedit data buku.
4. Menghapus data buku.
5. Menghubungkan aplikasi dengan database MySQL.

Database

- Nama database: "db_perpustakaan"
- Nama tabel: "buku"
- Sistem basis data: MySQL
- Koneksi database: MySQL Connector

Struktur Folder

perpus-flask/
├── templates/
│   ├── edit.html
│   ├── index.html
│   └── tambah.html
├── venv/
├── app.py
├── README.md
├── .gitignore
└── .gitattributes

Keterangan:

- "app.py": File utama untuk menjalankan aplikasi Flask.
- "templates/": Menyimpan halaman HTML aplikasi.
- "venv/": Lingkungan virtual Python untuk mengelola dependensi.
- ".gitignore": Mengatur file dan folder yang tidak disertakan ke GitHub.
- ".gitattributes": Mengatur format file dalam repository.
- "README.md": Dokumentasi aplikasi.

Folder "venv/" tidak disertakan dalam repository GitHub.

Cara Menjalankan Aplikasi

1. Pastikan Python dan MySQL sudah terpasang.

2. Buka folder proyek melalui Visual Studio Code.

3. Aktifkan virtual environment.

4. Install library yang dibutuhkan:
   
   "pip install Flask mysql-connector-python"

5. Jalankan aplikasi:
   
   "python app.py"

6. Buka browser dan akses alamat lokal yang ditampilkan pada terminal.

Pengujian Aplikasi

Pengujian dilakukan terhadap fitur CRUD (Create, Read, Update, Delete), yaitu:

- Menambahkan data buku.
- Menampilkan data buku.
- Mengedit data buku.
- Menghapus data buku.

Perubahan data diperiksa melalui aplikasi dan database MySQL di phpMyAdmin.

Status

Aplikasi dikembangkan sebagai bagian dari tugas praktikum Basis Data CRUD.