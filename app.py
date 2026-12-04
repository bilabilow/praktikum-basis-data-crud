from flask import Flask, render_template, request, redirect, flash
import mysql.connector

app = Flask(__name__)
app.secret_key = "perpustakaan-python"

def koneksi():
    return mysql.connector.connect(
        host="localhost",
        port=3307,
        user="root",
        password="",
        database="db_perpustakaan"
    )

@app.route("/")
def index():
    db = koneksi()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id_buku, judul, stok FROM buku ORDER BY id_buku"
    )
    buku = cursor.fetchall()

    cursor.close()
    db.close()

    return render_template("index.html", buku=buku)


@app.route("/tambah", methods=["GET", "POST"])
def tambah():
    if request.method == "POST":
        id_buku = request.form["id_buku"].strip()
        judul = request.form["judul"].strip()
        stok = request.form["stok"]

        db = koneksi()
        cursor = db.cursor()

        try:
            cursor.execute(
                "INSERT INTO buku (id_buku, judul, stok) VALUES (%s, %s, %s)",
                (id_buku, judul, stok)
            )
            db.commit()
            flash("Buku berhasil ditambahkan.")

        except mysql.connector.Error as e:
            db.rollback()
            flash(f"Gagal menambahkan buku: {e}")

        finally:
            cursor.close()
            db.close()

        return redirect("/")

    return render_template("tambah.html")

@app.route("/edit/<id_buku>", methods=["GET", "POST"])
def edit(id_buku):
    db = koneksi()
    cursor = db.cursor(dictionary=True)

    if request.method == "POST":
        judul = request.form["judul"].strip()
        stok = request.form["stok"]

        try:
            cursor.execute(
                "UPDATE buku SET judul = %s, stok = %s WHERE id_buku = %s",
                (judul, stok, id_buku)
            )
            db.commit()
            flash("Buku berhasil diperbarui.")
            cursor.close()
            db.close()
            return redirect("/")

        except mysql.connector.Error as e:
            db.rollback()
            flash(f"Gagal mengedit buku: {e}")

    cursor.execute(
        "SELECT id_buku, judul, stok FROM buku WHERE id_buku = %s",
        (id_buku,)
    )
    buku = cursor.fetchone()

    cursor.close()
    db.close()

    if buku is None:
        return "Buku tidak ditemukan", 404

    return render_template("edit.html", buku=buku)
@app.route("/hapus/<id_buku>", methods=["POST"])
def hapus(id_buku):
    db = koneksi()
    cursor = db.cursor()

    try:
        cursor.execute(
            "DELETE FROM buku WHERE id_buku = %s",
            (id_buku,)
        )
        db.commit()
        flash("Buku berhasil dihapus.")

    except mysql.connector.Error as e:
        db.rollback()
        flash(f"Gagal menghapus buku: {e}")

    finally:
        cursor.close()
        db.close()

    return redirect("/")


if __name__ == "__main__":
    app.run(debug=True)