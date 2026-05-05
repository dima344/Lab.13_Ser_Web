class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true; // Позначаємо, що це наша передбачувана помилка
    }
}
module.exports = AppError;