const express = require("express");
const router = express.Router();
const db = require("../config/db");

// MENAMPILKAN DATA BUKU
router.get("/", (req, res) => {
    db.query("SELECT * FROM buku ORDER BY id_buku", (err, results) => {
        if (err) {
            return res.status(500).json({
                pesan: "Gagal mengambil data buku",
                error: err.message
            });
        }

        res.json(results);
    });
});

// MENAMBAHKAN DATA BUKU
router.post("/", (req, res) => {
    const {
        id_buku,
        judul,
        pengarang,
        penerbit,
        tahun_terbit,
        stok
    } = req.body;

    if (!id_buku || !judul || !pengarang) {
        return res.status(400).json({
            pesan: "ID buku, judul, dan pengarang wajib diisi"
        });
    }

    const sql = `
        INSERT INTO buku
        (id_buku, judul, pengarang, penerbit, tahun_terbit, stok)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            id_buku,
            judul,
            pengarang,
            penerbit || null,
            tahun_terbit || null,
            stok ?? 0
        ],
        (err) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal menambahkan buku",
                    error: err.message
                });
            }

            res.json({ pesan: "Buku berhasil ditambahkan!" });
        }
    );
});

// MENGEDIT DATA BUKU
router.put("/:id", (req, res) => {
    const {
        judul,
        pengarang,
        penerbit,
        tahun_terbit,
        stok
    } = req.body;

    if (!judul || !pengarang) {
        return res.status(400).json({
            pesan: "Judul dan pengarang wajib diisi"
        });
    }

    const sql = `
        UPDATE buku
        SET judul = ?,
            pengarang = ?,
            penerbit = ?,
            tahun_terbit = ?,
            stok = ?
        WHERE id_buku = ?
    `;

    db.query(
        sql,
        [
            judul,
            pengarang,
            penerbit || null,
            tahun_terbit || null,
            stok,
            req.params.id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal memperbarui buku",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    pesan: "Buku tidak ditemukan"
                });
            }

            res.json({ pesan: "Buku berhasil diperbarui!" });
        }
    );
});

// MENGHAPUS DATA BUKU
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM buku WHERE id_buku = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal menghapus buku",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    pesan: "Buku tidak ditemukan"
                });
            }

            res.json({ pesan: "Buku berhasil dihapus!" });
        }
    );
});

module.exports = router;