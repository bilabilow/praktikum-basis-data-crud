const express = require("express");
const app = express();
const PORT = 3000;

// Koneksi database
require("./config/db");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Folder tampilan
app.use(express.static("public"));

// Routes buku
const bukuRoutes = require("./routes/buku");
app.use("/api/buku", bukuRoutes);

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});