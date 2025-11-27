const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// CONEXIÓN A MARIADB
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // o tu usuario de HeidiSQL
    password: 'root',        // tu contraseña
    database: 'mini_login',
    port: 3306           // si usas HeidiSQL normal
});

db.connect((err) => {
    if (err) {
        console.log('❌ Error conectando a MariaDB:', err);
        return;
    }
    console.log('✅ Conectado correctamente a MariaDB.');
});

// REGISTRO DE USUARIO
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: "Error al registrar" });
        }
        res.json({ message: "Usuario registrado correctamente" });
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
