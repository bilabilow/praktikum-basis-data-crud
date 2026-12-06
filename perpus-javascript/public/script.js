const formBuku = document.getElementById("formBuku");
const daftarBuku = document.getElementById("daftarBuku");

// Mengambil dan menampilkan data buku
async function tampilkanBuku() {
    try {
        const response = await fetch("/api/buku");

        if (!response.ok) {
            throw new Error("Gagal mengambil data buku");
        }

        const buku = await response.json();
        daftarBuku.innerHTML = "";

        buku.forEach((item) => {
            const baris = document.createElement("tr");

            const data = [
                item.id_buku,
                item.judul,
                item.pengarang,
                item.penerbit ?? "-",
                item.tahun_terbit ?? "-",
                item.stok
            ];

            data.forEach((nilai) => {
                const kolom = document.createElement("td");
                kolom.textContent = nilai;
                baris.appendChild(kolom);
            });

            const aksi = document.createElement("td");

            const tombolEdit = document.createElement("button");
            tombolEdit.textContent = "Edit";
            tombolEdit.onclick = () => editBuku(item);

            const tombolHapus = document.createElement("button");
            tombolHapus.textContent = "Hapus";
            tombolHapus.onclick = () => hapusBuku(item.id_buku);

            aksi.append(tombolEdit, tombolHapus);
            baris.appendChild(aksi);

            daftarBuku.appendChild(baris);
        });

    } catch (error) {
        alert(error.message);
    }
}

// Menambahkan buku
formBuku.addEventListener("submit", async function(event) {
    event.preventDefault();

    const dataBuku = {
        id_buku: document.getElementById("idBuku").value.trim(),
        judul: document.getElementById("judulBuku").value.trim(),
        pengarang: document.getElementById("pengarangBuku").value.trim(),
        penerbit: document.getElementById("penerbitBuku").value.trim() || null,
        tahun_terbit: document.getElementById("tahunTerbitBuku").value || null,
        stok: Number(document.getElementById("stokBuku").value)
    };

    try {
        const response = await fetch("/api/buku", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dataBuku)
        });

        const hasil = await response.json();
        alert(hasil.pesan);

        if (response.ok) {
            formBuku.reset();
            document.getElementById("stokBuku").value = 0;
            tampilkanBuku();
        }

    } catch (error) {
        alert("Gagal menghubungi server!");
    }
});

// Mengedit buku
async function editBuku(item) {
    const judul = prompt("Judul buku:", item.judul);
    if (judul === null || judul.trim() === "") return;

    const pengarang = prompt("Pengarang:", item.pengarang);
    if (pengarang === null || pengarang.trim() === "") return;

    const penerbit = prompt("Penerbit:", item.penerbit ?? "");
    if (penerbit === null) return;

    const tahun = prompt("Tahun terbit:", item.tahun_terbit ?? "");
    if (tahun === null) return;

    const stok = prompt("Stok:", item.stok);

    if (
        stok === null ||
        stok.trim() === "" ||
        !Number.isInteger(Number(stok)) ||
        Number(stok) < 0
    ) {
        alert("Stok tidak valid!");
        return;
    }

    const dataBuku = {
        judul: judul.trim(),
        pengarang: pengarang.trim(),
        penerbit: penerbit.trim() || null,
        tahun_terbit: tahun.trim() || null,
        stok: Number(stok)
    };

    try {
        const response = await fetch(
            `/api/buku/${encodeURIComponent(item.id_buku)}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dataBuku)
            }
        );

        const hasil = await response.json();
        alert(hasil.pesan);

        if (response.ok) tampilkanBuku();

    } catch (error) {
        alert("Gagal menghubungi server!");
    }
}

// Menghapus buku
async function hapusBuku(id) {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;

    try {
        const response = await fetch(
            `/api/buku/${encodeURIComponent(id)}`,
            { method: "DELETE" }
        );

        const hasil = await response.json();
        alert(hasil.pesan);

        if (response.ok) tampilkanBuku();

    } catch (error) {
        alert("Gagal menghubungi server!");
    }
}

// Menampilkan data saat halaman dibuka
tampilkanBuku();