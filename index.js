import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Mengakses file di folder public
app.use(express.static("public"));

// Routing halaman utama
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Routing halaman lain tanpa parameter
app.get("/about", (req, res) => {
    res.sendFile(__dirname + "/public/about.html");
});

app.get("/services", (req, res) => {
    res.sendFile(__dirname + "/public/services.html");
});

app.get("/contact", (req, res) => {
    res.sendFile(__dirname + "/public/contact.html");
});

// Routing dengan parameter
app.get("/mahasiswa/:nim", (req, res) => {
    const nim = req.params.nim;
    res.send(`Menampilkan data mahasiswa dengan NIM: ${nim}`);
});

// Menjalankan server
const hostname = "127.0.0.1";
const port = 3000;
app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
});
