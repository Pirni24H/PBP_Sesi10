const express = require('express');
const bodyParser = require('body-parser');
const dosencontroller = require('./controller/dosencontroller');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/dosen', dosencontroller);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
