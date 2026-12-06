<?php
require __DIR__ . '/../config/config.php';

$id = $_GET['id'] ?? $_POST['id_anggota'] ?? '';

if ($id === '') {
    die('ID anggota tidak ditemukan.');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama = trim($_POST['nama'] ?? '');
    $alamat = trim($_POST['alamat'] ?? '');
    $tgl_daftar = $_POST['tgl_daftar'] ?? '';

    if (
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

    $stmt = $pdo->prepare(
        "UPDATE anggota
         SET nama = :nama,
             alamat = :alamat,
             tgl_daftar = :tgl_daftar
         WHERE id_anggota = :id"
    );

    $stmt->execute([
        ':nama' => $nama,
        ':alamat' => $alamat !== '' ? $alamat : null,
        ':tgl_daftar' => $tgl_daftar,
        ':id' => $id
    ]);

    header('Location: index.php?pesan=diubah');
    exit;
}

$stmt = $pdo->prepare(
    "SELECT * FROM anggota WHERE id_anggota = :id"
);
$stmt->execute([':id' => $id]);
$data = $stmt->fetch();

if (!$data) {
    die('Data anggota tidak ditemukan.');
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Anggota</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div class="container">
    <h1>Edit Anggota</h1>

    <form action="edit.php" method="POST">
        <input type="hidden" name="id_anggota"
               value="<?= htmlspecialchars($data['id_anggota']) ?>">

        <p>
            <label>ID Anggota</label><br>
            <input type="text"
                   value="<?= htmlspecialchars($data['id_anggota']) ?>"
                   disabled>
        </p>

        <p>
            <label>Nama Anggota</label><br>
            <input type="text" name="nama" maxlength="50"
                   value="<?= htmlspecialchars($data['nama']) ?>"
                   required>
        </p>

        <p>
            <label>Alamat</label><br>
            <textarea name="alamat" maxlength="100"><?= htmlspecialchars($data['alamat'] ?? '') ?></textarea>
        </p>

        <p>
            <label>Tanggal Daftar</label><br>
            <input type="date" name="tgl_daftar"
                   value="<?= htmlspecialchars($data['tgl_daftar']) ?>"
                   required>
        </p>

        <button type="submit">Simpan Perubahan</button>
        <a href="index.php">Batal</a>
    </form>
</div>

</body>
</html>