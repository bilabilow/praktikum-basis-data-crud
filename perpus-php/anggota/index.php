<?php
require __DIR__ . '/../config/config.php';

$stmt = $pdo->query(
    "SELECT * FROM anggota ORDER BY nama ASC"
);
$anggota = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Anggota</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div class="container">
    <h1>Data Anggota</h1>

    <a href="form.php">+ Tambah Anggota</a>

    <table border="1" cellpadding="10" cellspacing="0">
        <thead>
            <tr>
                <th>ID Anggota</th>
                <th>Nama</th>
                <th>Alamat</th>
                <th>Tanggal Daftar</th>
                <th>Aksi</th>
            </tr>
        </thead>

        <tbody>
            <?php foreach ($anggota as $data): ?>
            <tr>
                <td><?= htmlspecialchars($data['id_anggota']) ?></td>
                <td><?= htmlspecialchars($data['nama']) ?></td>
                <td><?= htmlspecialchars($data['alamat'] ?? '') ?></td>
                <td><?= htmlspecialchars($data['tgl_daftar']) ?></td>
                <td>
                    <a href="edit.php?id=<?= urlencode($data['id_anggota']) ?>">Edit</a>
                    |
                    <a href="hapus.php?id=<?= urlencode($data['id_anggota']) ?>"
                       onclick="return confirm('Yakin ingin menghapus anggota ini?')">
                       Hapus
                    </a>
                </td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

</body>
</html>