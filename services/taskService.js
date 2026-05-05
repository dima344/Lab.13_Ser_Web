const Task = require('../models/Task');
const AppError = require('../utils/AppError');

exports.getAllTasks = async () => {
    return await Task.find().populate('createdBy', 'name email');
};

exports.getTaskById = async (id) => {
    const task = await Task.findById(id).populate('createdBy', 'name');
    if (!task) throw new AppError('Задачу не знайдено', 404);
    return task;
};

exports.createTask = async (data, userId) => {
    return await Task.create({ ...data, createdBy: userId });
};

exports.updateTask = async (id, data, currentUser) => {
    const task = await Task.findById(id);
    if (!task) throw new AppError('Задачу не знайдено', 404);

    if (task.createdBy.toString() !== currentUser._id.toString() && currentUser.role !== 'admin') {
        throw new AppError('Ви не маєте прав редагувати цю задачу', 403);
    }

    Object.assign(task, data);
    await task.save();
    return task;
};

exports.deleteTask = async (id) => {
    const task = await Task.findByIdAndDelete(id);
    if (!task) throw new AppError('Задачу не знайдено', 404);
    return task;
};