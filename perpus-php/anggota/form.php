<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tambah Anggota</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div class="container">
    <h1>Tambah Anggota</h1>

    <form action="tambah.php" method="POST">
        <p>
            <label>ID Anggota</label><br>
            <input type="text" name="id_anggota"
                   maxlength="4" required>
        </p>

        <p>
            <label>Nama Anggota</label><br>
            <input type="text" name="nama"
                   maxlength="50" required>
        </p>

        <p>
            <label>Alamat</label><br>
            <textarea name="alamat" maxlength="100"></textarea>
        </p>

        <p>
            <label>Tanggal Daftar</label><br>
            <input type="date" name="tgl_daftar" required>
        </p>

        <button type="submit">Simpan</button>
        <a href="index.php">Batal</a>
    </form>
</div>

</body>
</html>