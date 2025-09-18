const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Hello from Project 2! This is a Node.js web app.');
});

app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
