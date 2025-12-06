const express = require('express');
const router = express.Router();
const db = require('../models/db');


router.get('/', (req, res) => {
    const { prodi, gender, sort, order = 'asc', page = 1, limit = 10 } = req.query;

    let query = "SELECT * FROM dosen";
    let params = [];


    let conditions = [];
    if (prodi) {
        conditions.push("prodi = ?");
        params.push(prodi);
    }
    if (gender) {
        conditions.push("gender = ?");
        params.push(gender);
    }
    if (conditions.length > 0) {
        query += " WHERE " + conditions.join(" AND ");
    }


    if (sort) {
        query += ` ORDER BY ${sort} ${order.toUpperCase()}`;
    }

    const offset = (page - 1) * limit;
    query += ` LIMIT ${limit} OFFSET ${offset}`;

    db.query(query, params, (error, results) => {
        if (error) {
            console.error("Error fetching dosen:", error);
            return res.status(500).json({ message: "Internal Server Error" });
        }
        res.json({
            page: Number(page),
            limit: Number(limit),
            count: results.length,
            data: results
        });
    });
});


router.get('/:nidn', (req, res) => {
    const nidn = req.params.nidn;

    db.query('SELECT * FROM dosen WHERE nidn = ?', [nidn], (error, results) => {
        if (error) {
            console.error('Error fetching dosen:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        } else if (results.length === 0) {
            res.status(404).json({ message: 'Dosen not found' });
        } else {
            res.json(results[0]);
        }
    });
});


router.put('/:nidn', (req, res) => {
    const nidn = req.params.nidn;
    const { nama_dosen, gender, prodi, email } = req.body;

    const sql = `
        UPDATE dosen 
        SET nama_dosen = ?, gender = ?, prodi = ?, email = ?
        WHERE nidn = ?
    `;

    db.query(sql, [nama_dosen, gender, prodi, email, nidn], (error) => {
        if (error) {
            console.error('Error updating dosen:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        } else {
            res.json({ message: 'Dosen updated successfully' });
        }
    });
});


router.delete('/:nidn', (req, res) => {
    const nidn = req.params.nidn;

    db.query('DELETE FROM dosen WHERE nidn = ?', [nidn], (error) => {
        if (error) {
            console.error('Error deleting dosen:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        } else {
            res.json({ message: 'Dosen deleted successfully' });
        }
    });
});

module.exports = router;
