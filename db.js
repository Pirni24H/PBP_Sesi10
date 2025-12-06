const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',       // sesuaikan user MySQL kamu
    password: '',       // kosong kalau default
    database: 'dosen'   // <-- ini harus SAMA PERSIS dengan nama database kamu
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL database:', err);
    } else {
        console.log('Connected to MySQL database');
    }
});

module.exports = connection;
