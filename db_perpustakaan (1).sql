-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Waktu pembuatan: 05 Des 2026 pada 01.19
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_perpustakaan`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `anggota`
--

CREATE TABLE `anggota` (
  `id_anggota` char(4) NOT NULL,
  `nama` varchar(50) NOT NULL,
  `alamat` varchar(100) DEFAULT NULL,
  `tgl_daftar` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `anggota`
--

INSERT INTO `anggota` (`id_anggota`, `nama`, `alamat`, `tgl_daftar`) VALUES
('A001', 'Andi Pratama', 'Jl. Kenanga 12', '2025-08-15'),
('A002', 'Siti Rahmawati', 'Jl. Melati 5', '2025-08-20'),
('A003', 'Rizky Maulana', 'Jl. Mawar 21', '2025-09-01'),
('A004', 'Dewi Lestari', 'Jl. Anggrek 7', '2025-09-10'),
('A005', 'Fajar Nugroho', 'Jl. Dahlia 3', '2026-01-05'),
('A006', 'Nadia Putri', 'Jl. Flamboyan 9', '2026-02-14');

-- --------------------------------------------------------

--
-- Struktur dari tabel `buku`
--

CREATE TABLE `buku` (
  `id_buku` char(4) NOT NULL,
  `judul` varchar(100) NOT NULL,
  `pengarang` varchar(50) NOT NULL,
  `penerbit` varchar(50) DEFAULT NULL,
  `tahun_terbit` int(11) DEFAULT NULL,
  `stok` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `buku`
--

INSERT INTO `buku` (`id_buku`, `judul`, `pengarang`, `penerbit`, `tahun_terbit`, `stok`) VALUES
('B001', 'Sistem Basis Data', 'Abraham Silberschatz', 'McGraw-Hill', 2019, 8),
('B002', 'Pemrograman Python Dasar', 'Budi Raharjo', 'Informatika', 2021, 7),
('B003', 'Algoritma dan Struktur Data', 'Rinaldi Munir', 'Informatika', 2020, 5),
('B004', 'Rekayasa Perangkat Lunak', 'Roger Pressman', 'McGraw-Hill', 2022, 4),
('B005', 'Jaringan Komputer', 'Andrew Tanenbaum', 'Pearson', 2023, 5),
('B006', 'Kecerdasan Buatan', 'Suyanto', 'Informatika', 2024, 3),
('B008', 'Belajar Pemrogaman Web', 'Andi', 'Informatika', 2025, 10);

-- --------------------------------------------------------

--
-- Struktur dari tabel `peminjaman`
--

CREATE TABLE `peminjaman` (
  `id_pinjam` int(11) NOT NULL,
  `id_anggota` char(4) NOT NULL,
  `id_buku` char(4) NOT NULL,
  `tgl_pinjam` date NOT NULL,
  `tgl_kembali` date DEFAULT NULL,
  `status` enum('dipinjam','kembali') NOT NULL DEFAULT 'dipinjam'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `peminjaman`
--

INSERT INTO `peminjaman` (`id_pinjam`, `id_anggota`, `id_buku`, `tgl_pinjam`, `tgl_kembali`, `status`) VALUES
(1, 'A001', 'B001', '2026-01-10', '2026-01-17', 'kembali'),
(2, 'A002', 'B001', '2026-02-03', '2026-02-09', 'kembali'),
(3, 'A003', 'B001', '2026-03-12', '2026-03-18', 'kembali'),
(4, 'A004', 'B001', '2026-05-20', '2026-05-27', 'kembali'),
(5, 'A005', 'B001', '2026-10-02', '2026-10-08', 'kembali'),
(6, 'A001', 'B002', '2026-03-01', '2026-03-08', 'kembali'),
(7, 'A001', 'B003', '2026-06-15', '2026-06-22', 'kembali'),
(8, 'A001', 'B004', '2026-10-25', '2026-12-05', 'kembali'),
(9, 'A001', 'B005', '2026-11-08', '2026-12-05', 'kembali'),
(10, 'A002', 'B003', '2026-07-11', '2026-07-16', 'kembali'),
(11, 'A003', 'B006', '2026-10-30', '2026-12-05', 'kembali'),
(12, 'A004', 'B002', '2026-11-10', '2026-12-05', 'kembali'),
(13, 'A001', 'B002', '2026-12-05', '2026-12-05', 'kembali');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `anggota`
--
ALTER TABLE `anggota`
  ADD PRIMARY KEY (`id_anggota`);

--
-- Indeks untuk tabel `buku`
--
ALTER TABLE `buku`
  ADD PRIMARY KEY (`id_buku`);

--
-- Indeks untuk tabel `peminjaman`
--
ALTER TABLE `peminjaman`
  ADD PRIMARY KEY (`id_pinjam`),
  ADD KEY `id_anggota` (`id_anggota`),
  ADD KEY `id_buku` (`id_buku`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `peminjaman`
--
ALTER TABLE `peminjaman`
  MODIFY `id_pinjam` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `peminjaman`
--
ALTER TABLE `peminjaman`
  ADD CONSTRAINT `peminjaman_ibfk_1` FOREIGN KEY (`id_anggota`) REFERENCES `anggota` (`id_anggota`),
  ADD CONSTRAINT `peminjaman_ibfk_2` FOREIGN KEY (`id_buku`) REFERENCES `buku` (`id_buku`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
