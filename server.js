const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware untuk file statis
app.use(express.static(path.join(__dirname,'public')));

// Route untuk halaman utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/business', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'business.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'profile.html'));
});

// Route API contoh
app.get('/api/data', (req, res) => {
    res.json({ 
        message: 'Hello World!',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});