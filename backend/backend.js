const express = require('express');
const pool = require('./db');
const path = require('path');
const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;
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