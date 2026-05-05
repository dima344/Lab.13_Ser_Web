require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const AppError = require('./utils/AppError');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes'); // Нові маршрути

const app = express();
app.use(express.json());

// ДОДАНО ДЛЯ ЛАБОРАТОРНОЇ №13:
// Це дозволяє серверу віддавати HTML-файли з папки 'public' прямо в браузер
app.use(express.static('public'));

// Підключення маршрутів API
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// 404 Обробник (якщо маршрут API не знайдено)
app.use('*', (req, res, next) => {
    next(new AppError(`Маршрут ${req.originalUrl} не знайдено`, 404));
});

// Централізований Error Handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.isOperational ? err.message : 'Внутрішня помилка сервера';
    
    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB підключено');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`🚀 Сервер запущено на порту ${PORT}`));
    })
    .catch(err => console.error('❌ Помилка підключення до БД:', err));