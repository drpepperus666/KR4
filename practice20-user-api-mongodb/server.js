const express = require('express');
const swaggerUi = require('swagger-ui-express');
const connectDB = require('./config/mongodb');
const usersRoutes = require('./routes/users');
const swaggerSpec = require('./swagger-spec');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Маршруты
app.use('/api/users', usersRoutes);

// Базовый маршрут
app.get('/', (req, res) => {
    res.json({
        message: 'Добро пожаловать в User Management API (MongoDB)',
        swagger: '/api-docs',
        endpoints: {
            'POST /api/users': 'Создание нового пользователя',
            'GET /api/users': 'Получение списка пользователей',
            'GET /api/users/:id': 'Получение конкретного пользователя',
            'PATCH /api/users/:id': 'Обновление информации пользователя',
            'DELETE /api/users/:id': 'Удаление пользователя',
        },
    });
});

// Инициализация БД и запуск сервера
const initializeApp = async () => {
    try {
        // Подключение к MongoDB
        await connectDB();

        // Запуск сервера
        app.listen(PORT, () => {
            console.log(`\n✓ Сервер запущен на http://localhost:${PORT}`);
            console.log(`\n✓ Swagger документация: http://localhost:${PORT}/api-docs`);
            console.log(`\n📍 Доступные маршруты:`);
            console.log(`   POST /api/users              - Создание нового пользователя`);
            console.log(`   GET /api/users               - Получение списка пользователей`);
            console.log(`   GET /api/users/:id           - Получение конкретного пользователя`);
            console.log(`   PATCH /api/users/:id         - Обновление информации пользователя`);
            console.log(`   DELETE /api/users/:id        - Удаление пользователя`);
            console.log(`   GET  /api-docs               - Swagger UI`);
        });
    } catch (error) {
        console.error('❌ Ошибка инициализации приложения:');
        console.error('   Убедитесь, что MongoDB запущена и доступна.');
        console.error('   Детали ошибки:', error.message);
        process.exit(1);
    }
};

// Обработка ошибок
process.on('unhandledRejection', (err) => {
    console.error('❌ Необработанная ошибка:', err);
});

initializeApp();
