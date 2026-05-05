const express = require('express');
const router = express.Router();
const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');
const { 
    getAllTasks, 
    getTask, 
    createTask, 
    updateTask, 
    deleteTask 
} = require('../controllers/taskController');

// Публічні маршрути
router.get('/', getAllTasks);
router.get('/:id', getTask); // Тут була помилка, тепер має працювати

// Тільки авторизовані
router.post('/', protect, createTask);
router.put('/:id', protect, updateTask);

// Тільки адмін
router.delete('/:id', protect, restrictTo('admin'), deleteTask);

module.exports = router;