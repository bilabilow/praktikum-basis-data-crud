<?php
require __DIR__ . '/../config/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.php');
    exit;
}

$id = $_POST['id_anggota'] ?? '';

if ($id === '') {
    die('ID anggota tidak ditemukan.');
}

try {
    $stmt = $pdo->prepare(
        "DELETE FROM anggota WHERE id_anggota = :id"
    );

    $stmt->execute([':id' => $id]);

    if ($stmt->rowCount() === 0) {
        die('Data anggota tidak ditemukan.');
    }

    header('Location: index.php?pesan=dihapus');
    exit;

} catch (PDOException $e) {
    die('Anggota tidak dapat dihapus. Periksa apakah masih memiliki transaksi peminjaman.');
}