const User = require('../models/User');
const AppError = require('../utils/AppError');
const bcrypt = require('bcryptjs');

exports.registerUser = async ({ name, email, password, role }) => {
    const existing = await User.findOne({ email });
    if (existing) throw new AppError('Користувач із таким email вже існує', 409);
    return await User.create({ name, email, password, role });
};

exports.loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new AppError('Невірний email або пароль', 401);
    }
    return user;
};