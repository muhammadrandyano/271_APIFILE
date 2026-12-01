require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

// Import koneksi database
const connectDatabase = require('./config/db');

// Middleware Penting
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // WAJIB UNTUK FORM-DATA (UPLOAD)

// Middleware untuk akses folder uploads (agar gambar bisa dilihat di browser)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Import Routes
const apiRoutes = require('./routes/api');

// Gunakan Routes
app.use('/api', apiRoutes);

// Jalankan Server
const PORT = process.env.PORT || 3000;

connectDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server berjalan di port ${PORT}`);
    });
});