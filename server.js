
const express = require('express');

const app = express();
const PORT = 3000;

// First endpoint
app.get('/hello', (req, res) => {
    res.send('Hello from Express!');
});

// Second endpoint
app.get('/hi', (req, res) => {
    res.send('Hi from Express!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
