const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

console.log("1. Server faylı oxunur...");

// Verilənlər bazasına qoşuluruq
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.error("XƏTA: Baza qoşulmadı:", err.message);
    } else {
        console.log("2. Database uğurla qoşuldu.");
    }
});

// Cədvəli yaradırıq
db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    password TEXT NOT NULL
)`, (err) => {
    if (err) {
        console.error("XƏTA: Cədvəl yaradılmadı:", err.message);
    } else {
        console.log("3. Cədvəl (users) hazırdır.");
    }
});

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Məlumatı qəbul edən hissə
app.post('/istifadeci', (req, res) => {
    const { email, password } = req.body;
    console.log("GƏLƏN MƏLUMAT:", email);

    const query = `INSERT INTO users (email, password) VALUES (?, ?)`;
    db.run(query, [email, password], function(err) {
        if (err) {
            console.log("Yazarkən xəta:", err.message);
            return res.send("Xəta baş verdi.");
        }
        console.log("Məlumat bazaya yazıldı!");
        res.redirect('/films.html');
    });
});

app.listen(PORT, () => {
    console.log(`4. Server işləyir: http://localhost:${PORT}`);
});