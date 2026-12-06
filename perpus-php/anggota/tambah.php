<?php
require __DIR__ . '/../config/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: form.php');
    exit;
}

$id = strtoupper(trim($_POST['id_anggota'] ?? ''));
$nama = trim($_POST['nama'] ?? '');
$alamat = trim($_POST['alamat'] ?? '');
$tgl_daftar = $_POST['tgl_daftar'] ?? '';

if (
    !preg_match('/^[A-Z0-9]{4}$/', $id) ||
    $nama === '' ||
    strlen($nama) > 50 ||
    strlen($alamat) > 100 ||
    $tgl_daftar === ''
) {
    die('Data tidak valid. Periksa kembali formulir.');
}

$date = DateTime::createFromFormat('!Y-m-d', $tgl_daftar);

if (!$date || $date->format('Y-m-d') !== $tgl_daftar) {
    die('Format tanggal tidak valid.');
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO anggota (id_anggota, nama, alamat, tgl_daftar)
         VALUES (:id, :nama, :alamat, :tgl_daftar)"
    );

    $stmt->execute([
        ':id' => $id,
        ':nama' => $nama,
        ':alamat' => $alamat !== '' ? $alamat : null,
        ':tgl_daftar' => $tgl_daftar
    ]);

    header('Location: index.php?pesan=ditambah');
    exit;

} catch (PDOException $e) {
    die('Gagal menambahkan anggota. Pastikan ID belum digunakan.');
}