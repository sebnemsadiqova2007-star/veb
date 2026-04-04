/*
// Gərəkli kitabxanaları (modulları) proqrama daxil edirik
const express = require('express'); // Veb server qurmaq üçün Express çərçivəsi
const sqlite3 = require('sqlite3').verbose(); // SQLite verilənlər bazası ilə işləmək üçün
const path = require('path'); // Fayl yollarını idarə etmək üçün standart Node.js modulu

const app = express(); // Express tətbiqini başladırıq
const PORT = 3000; // Serverin işləyəcəyi port nömrəsi

// Proqramın olduğu qovluqda 'database.db' adlı bazaya qoşuluruq (yoxdursa yaradılır)
const db = new sqlite3.Database('./database.db');

// Baza əməliyyatlarını ardıcıl yerinə yetirmək üçün serialize istifadə edirik
db.serialize(() => {
    // 'users' cədvəli yoxdursa yaradırıq: id (avtomatik artan), email və şifrə sütunları ilə
    db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, password TEXT)");
    
    // Test üçün bazaya bir 'admin' hesabı əlavə edirik (INSERT OR IGNORE təkrar yazılmasının qarşısını alır)
    db.run("INSERT OR IGNORE INTO users (id, email, password) VALUES (1, 'admin@film.com', 'admin12345')");
});

// Gələn POST məlumatlarını (form data) oxuya bilmək üçün konfiqurasiya
app.use(express.urlencoded({ extended: true }));

// HTML, CSS və JS fayllarının brauzer tərəfindən birbaşa oxunması üçün statik qovluq təyini
app.use(express.static(__dirname));

// HTML formundan '/istifadeci' ünvanına gələn POST sorğusunu qarşılayırıq
app.post('/istifadeci', (req, res) => {
    // HTML-dəki inputların 'name' atributuna əsasən məlumatları dəyişənlərə daxil edirik
    const email = req.body.email; // İstifadəçinin yazdığı email və ya SQL kodu
    const password = req.body.password; // İstifadəçinin yazdığı şifrə

    console.log("Daxil olan email:", email); // Server terminalında yoxlama üçün çap edirik

    // Aşağıdakı query dəyişənləri birbaşa dırnaqlar arasına qoyur (${email}). Bu, SQL Injection hücumuna tam yol açır, çünki istifadəçi bura SQL əmrləri yaza bilər.
    const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

    // Bazada bu email və şifrəyə uyğun sətir (row) axtarırıq
    db.get(query, (err, row) => {
        // Əgər SQL sorğusunda sintaksis xətası olarsa (məsələn, tək dırnaq sındırarsa)
        if (err) {
            return res.status(500).send("<h1>SQL Xətası!</h1><p>" + err.message + "</p>");
        }
        
        // Əgər baza bir nəticə taparsa (row dolu olarsa)
        if (row) {
            // Giriş uğurlu sayılır və istifadəçiyə mesaj göstərilir
            res.send(`<h1>Xoş gəldin!</h1><p>Sızma uğurludur! Hesab: <b>${row.email}</b></p>`);
        } else {
            // Heç bir uyğun istifadəçi tapılmasa
            res.send("<h1>Giriş alınmadı!</h1><p>Məlumatlar səhvdir.</p>");
        }
    });
});

// Serveri müəyyən olunmuş portda başladırıq
app.listen(PORT, () => {
    console.log(`Server işləyir: http://localhost:${PORT}`);
});
*/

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