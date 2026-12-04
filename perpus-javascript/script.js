let buku = [];

const formBuku = document.getElementById("formBuku");
const daftarBuku = document.getElementById("daftarBuku");

function tampilkanBuku() {
    daftarBuku.innerHTML = "";

    buku.forEach((item, index) => {
        const baris = document.createElement("tr");

        baris.innerHTML = `
            <td>${item.id}</td>
            <td>${item.judul}</td>
            <td>${item.stok}</td>
            <td>
                <button onclick="editBuku(${index})">Edit</button>
                <button onclick="hapusBuku(${index})">Hapus</button>
            </td>
        `;

        daftarBuku.appendChild(baris);
    });
}

formBuku.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("idBuku").value.trim();
    const judul = document.getElementById("judulBuku").value.trim();
    const stok = Number(document.getElementById("stokBuku").value);

    if (buku.some(item => item.id === id)) {
        alert("ID buku sudah digunakan!");
        return;
    }

    buku.push({ id, judul, stok });

    tampilkanBuku();
    formBuku.reset();

    alert("Buku berhasil ditambahkan!");
});

function editBuku(index) {
    const judulBaru = prompt("Masukkan judul buku baru:", buku[index].judul);

    if (judulBaru === null || judulBaru.trim() === "") return;

    const stokBaru = prompt("Masukkan stok buku baru:", buku[index].stok);

    if (stokBaru === null || stokBaru.trim() === "" ||
        !Number.isInteger(Number(stokBaru)) || Number(stokBaru) < 0) {
        alert("Stok tidak valid!");
        return;
    }

    buku[index].judul = judulBaru.trim();
    buku[index].stok = Number(stokBaru);

    tampilkanBuku();
    alert("Buku berhasil diperbarui!");
}

function hapusBuku(index) {
    const konfirmasi = confirm("Yakin ingin menghapus buku ini?");

    if (konfirmasi) {
        buku.splice(index, 1);
        tampilkanBuku();
        alert("Buku berhasil dihapus!");
    }
}