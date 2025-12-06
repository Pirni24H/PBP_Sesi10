const dosenNidn = '112233'; // NIDN dosen yang ingin di-update

const updatedDosen = {
    nama: 'Pirni',
    gender: 'P',
    prodi: 'Informatika',
    email: 'pirni@gmail.com'
};

fetch(`http://localhost:3000/dosen/${dosenNidn}`, {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(updatedDosen)
})
    .then(response => response.json())
    .then(data => console.log('UPDATE Dosen:', data))
    .catch(error => console.error('Error:', error));

    //delete dosen
    const deleteNidn = '123456';

fetch(`http://localhost:3000/dosen/${deleteNidn}`, {
    method: 'DELETE'
})
    .then(res => res.json())
    .then(data => console.log("DELETE:", data))
    .catch(err => console.error("DELETE ERROR:", err));
router.post('/', (req, res) => {
    const { nidn, nama_dosen, gender, prodi, email } = req.body;

    const query = `INSERT INTO dosen (nidn, nama_dosen, gender, prodi, email) VALUES (?, ?, ?, ?, ?)`;
    const values = [nidn, nama_dosen, gender, prodi, email];

    db.query(query, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err });
        }
        res.json({ message: "Dosen added successfully" });
    });
});
