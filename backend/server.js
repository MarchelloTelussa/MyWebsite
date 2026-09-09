const express = require('express'); //menggunakna express untuk membuat server
const pool = require('./db'); //mengimport koneksi database dari file db.js
const path = require('path');// mengelola dan manipulasi path file dan direktori
const app = express(); //membuat instance dari express

app.use(express.json()); //middleware untuk parsing JSON dari request body

app.use(express.static
    (path.join //menggabungkan folder-folder menjadi satu alamat yang valid, sekaligus menangani perbedaan sistem operasi
        (__dirname, "../public") //dirname adalah variable global yang berisi path absolute
    )
); //membuka akses file statis dari direktori public

app.post("/api/login", async (req, res) => { //membuat endpoint untuk login dengan method POST
    const { email, password } = req.body; //mengambil data email dan password dari request body
    try {
        const result = await pool.query("SELECT * FROM users WHERE email = $1 AND pass = $2", [email, password]);

        console.log(result.rows);

        if (result.rows.length > 0) {
            res.status(200).json({ success: true, message: "Login successful", user: result.rows[0] });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});