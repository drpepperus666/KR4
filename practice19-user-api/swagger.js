const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User Management API',
      version: '1.0.0',
      description: 'API для управления пользователями с использованием PostgreSQL',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          required: ['first_name', 'last_name'],
          properties: {
            id: {
              type: 'integer',
              description: 'Уникальный идентификатор пользователя',
              example: 1,
            },
            first_name: {
              type: 'string',
              description: 'Имя пользователя',
              example: 'Иван',
            },
            last_name: {
              type: 'string',
              description: 'Фамилия пользователя',
              example: 'Петров',
            },
            age: {
              type: 'integer',
              nullable: true,
              description: 'Возраст пользователя',
              example: 25,
            },
            created_at: {
              type: 'integer',
              description: 'Unix timestamp времени создания',
              example: 1704067200,
            },
            updated_at: {
              type: 'integer',
              description: 'Unix timestamp времени обновления',
              example: 1704067200,
            },
          },
        },
        CreateUserRequest: {
          type: 'object',
          required: ['first_name', 'last_name'],
          properties: {
            first_name: {
              type: 'string',
              description: 'Имя пользователя',
              example: 'Иван',
            },
            last_name: {
              type: 'string',
              description: 'Фамилия пользователя',
              example: 'Петров',
            },
            age: {
              type: 'integer',
              nullable: true,
              description: 'Возраст пользователя',
              example: 25,
            },
          },
        },
        UpdateUserRequest: {
          type: 'object',
          properties: {
            first_name: {
              type: 'string',
              description: 'Имя пользователя',
              example: 'Иван',
            },
            last_name: {
              type: 'string',
              description: 'Фамилия пользователя',
              example: 'Сидоров',
            },
            age: {
              type: 'integer',
              nullable: true,
              description: 'Возраст пользователя',
              example: 26,
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Описание ошибки',
            },
          },
        },
        DeleteResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Сообщение об успешном удалении',
            },
            id: {
              type: 'integer',
              description: 'ID удаленного пользователя',
            },
          },
        },
      },
    },
  },
  apis: ['./routes/users.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
