const { Sequelize } = require('sequelize');

// Конфигурация для локальной PostgreSQL
// Используйте следующие параметры:
// user: 'postgres' (или ваше имя пользователя)
// password: 'ваш пароль'
// host: 'localhost'
// port: 5432
// database: 'user_management' (или другое имя БД)

// Для облачной ElephantSQL используйте connectionString
// const connectionString = 'postgres://username:password@host:5432/database';

const sequelize = new Sequelize({
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'user_management',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  dialect: 'postgres',
  logging: console.log,
});

module.exports = sequelize;
