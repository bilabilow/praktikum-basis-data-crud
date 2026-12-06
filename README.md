# **Praktikum Basis Data — CRUD Sistem Informasi Perpustakaan**

**Nama :**  Salsabila Syakira  
**NIM  :**  26091397163  
**Kelas:**  2026Inter

---

## Deskripsi Proyek

Repositori ini berisi aplikasi Sistem Informasi Perpustakaan untuk mengelola data buku serta transaksi peminjaman dan pengembalian buku. Aplikasi menggunakan database MySQL bernama `db_perpustakaan` dan dibuat dalam tiga implementasi bahasa pemrograman yang berbeda:

1. **PHP Native** (`perpus-php/`) — menggunakan PHP dan PDO untuk menghubungkan aplikasi dengan database MySQL.
2. **Python Flask** (`perpus-flask/`) — menggunakan Flask sebagai framework web Python.
3. **JavaScript / Node.js Express** (`perpus-javascript/`) — menggunakan Express sebagai framework server dan MySQL untuk koneksi database.

Setiap implementasi menerapkan konsep CRUD (*Create, Read, Update, Delete*) dalam pengelolaan data perpustakaan.

---

## Struktur Repositori

```text
praktikum-basis-data-crud/
├── perpus-php/                    # Implementasi PHP Native
│   ├── anggota/                   # Pengelolaan data anggota
│   ├── aset/                      # File pendukung aplikasi
│   ├── buku/                      # Pengelolaan data buku
│   ├── config/                    # Konfigurasi database
│   ├── includes/                  # Fungsi dan komponen halaman
│   ├── peminjaman/                # Pengelolaan transaksi peminjaman
│   ├── index.php                  # Halaman utama PHP
│   └── README.md                  # Dokumentasi PHP
│
├── perpus-flask/                  # Implementasi Python Flask
│   ├── templates/                 # Template halaman aplikasi
│   ├── app.py                     # Program utama Flask
│   ├── requirements.txt           # Dependensi Python
│   └── README.md                  # Dokumentasi Flask
│
├── perpus-javascript/             # Implementasi JavaScript
│   ├── config/                    # Konfigurasi database
│   ├── public/                    # File tampilan aplikasi
│   ├── routes/                    # Routing aplikasi
│   ├── server.js                  # Server utama
│   ├── package.json               # Konfigurasi Node.js
│   ├── package-lock.json          # Versi dependensi
│   └── README.md                  # Dokumentasi JavaScript
│
├── dokumentasi-crud/              # Dokumentasi pengujian aplikasi
│   ├── Dokumentasi PHP/
│   ├── Dokumentasi Python Flask/
│   └── Dokumentasi JavaScript/
│
├── db_perpustakaan.sql            # Database MySQL
├── .gitattributes                 # Pengaturan deteksi bahasa GitHub
├── .gitignore                     # File yang diabaikan Git
└── README.md                      # Dokumentasi repositori
```

---

## Teknologi yang Digunakan

- **PHP Native** — bahasa pemrograman untuk membangun aplikasi versi PHP.
- **Python Flask** — framework Python untuk membangun aplikasi web.
- **JavaScript / Node.js Express** — teknologi JavaScript untuk membangun aplikasi web.
- **MySQL** — DBMS untuk menyimpan data perpustakaan.
- **HTML dan CSS** — digunakan untuk menyusun tampilan aplikasi.

---

## Fitur Aplikasi

1. Menampilkan daftar buku dari database.
2. Menambahkan data buku baru.
3. Mengubah data buku.
4. Menghapus data buku.
5. Menampilkan daftar transaksi peminjaman.
6. Menambahkan transaksi peminjaman buku.
7. Memproses pengembalian buku dan memperbarui stok.
8. Melakukan validasi data sebelum disimpan.

---

## Database

Database yang digunakan bernama `db_perpustakaan`. Jalankan file `db_perpustakaan.sql` melalui MySQL atau phpMyAdmin sebelum menjalankan aplikasi. File tersebut berisi struktur database, tabel buku, anggota, peminjaman, serta data awal untuk pengujian.

---

## Cara Menjalankan Aplikasi

### 1. Persiapan Database

1. Jalankan MySQL melalui XAMPP.
2. Buka phpMyAdmin.
3. Import file `db_perpustakaan.sql`.

### 2. PHP Native

1. Letakkan folder `perpus-php` di dalam folder `htdocs`.
2. Sesuaikan konfigurasi database pada `perpus-php/config/config.php`.
3. Jalankan Apache dan MySQL melalui XAMPP.
4. Buka `http://localhost:8080/perpus-php/` melalui browser.

### 3. Python Flask

1. Masuk ke folder `perpus-flask`.
2. Install dependensi dengan `pip install -r requirements.txt`.
3. Sesuaikan konfigurasi database jika diperlukan.
4. Jalankan `python app.py`.
5. Buka alamat lokal yang ditampilkan terminal.

### 4. JavaScript / Node.js Express

1. Masuk ke folder `perpus-javascript`.
2. Install dependensi dengan `npm install`.
3. Sesuaikan konfigurasi database jika diperlukan.
4. Jalankan `npm start`.
5. Buka `http://localhost:3000` melalui browser.

---

## Dokumentasi

Folder `dokumentasi-crud/` berisi dokumentasi pengujian aplikasi berdasarkan implementasi PHP Native, Python Flask, dan JavaScript.
