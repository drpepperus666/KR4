const mongoose = require('mongoose');

// Конфигурация для подключения к MongoDB
// Используйте следующие параметры:
// Локальное подключение: mongodb://localhost:27017/user_management
// Или облачное (MongoDB Atlas): mongodb+srv://username:password@cluster.mongodb.net/user_management

const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://drpepper:1234@drpepper.7eetlur.mongodb.net/user_management?retryWrites=true&w=majority&appName=drpepper';

const connectDB = async () => {
    try {
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✓ Успешное подключение к MongoDB');
    } catch (error) {
        console.error('❌ Ошибка подключения к MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
