/** OpenAPI 3 — документация User Management API */
module.exports = {
    openapi: '3.0.3',
    info: {
        title: 'User Management API',
        version: '1.0.0',
        description: 'REST API пользователей (MongoDB / Mongoose)',
    },
    servers: [{ url: '/', description: 'Текущий хост (тот же, что у Swagger UI)' }],
    tags: [{ name: 'Users', description: 'Операции с пользователями' }],
    paths: {
        '/api/users': {
            get: {
                tags: ['Users'],
                summary: 'Список пользователей',
                responses: {
                    200: {
                        description: 'Массив пользователей',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'array',
                                    items: { $ref: '#/components/schemas/User' },
                                },
                            },
                        },
                    },
                    500: { $ref: '#/components/responses/ServerError' },
                },
            },
            post: {
                tags: ['Users'],
                summary: 'Создать пользователя',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserInput' },
                        },
                    },
                },
                responses: {
                    201: {
                        description: 'Созданный пользователь',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' },
                            },
                        },
                    },
                    400: { $ref: '#/components/responses/BadRequest' },
                    500: { $ref: '#/components/responses/ServerError' },
                },
            },
        },
        '/api/users/{id}': {
            get: {
                tags: ['Users'],
                summary: 'Пользователь по ID',
                parameters: [{ $ref: '#/components/parameters/UserId' }],
                responses: {
                    200: {
                        description: 'Пользователь',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' },
                            },
                        },
                    },
                    400: { $ref: '#/components/responses/BadRequest' },
                    404: { $ref: '#/components/responses/NotFound' },
                    500: { $ref: '#/components/responses/ServerError' },
                },
            },
            patch: {
                tags: ['Users'],
                summary: 'Обновить пользователя',
                parameters: [{ $ref: '#/components/parameters/UserId' }],
                requestBody: {
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserPatch' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Обновлённый пользователь',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' },
                            },
                        },
                    },
                    400: { $ref: '#/components/responses/BadRequest' },
                    404: { $ref: '#/components/responses/NotFound' },
                    500: { $ref: '#/components/responses/ServerError' },
                },
            },
            delete: {
                tags: ['Users'],
                summary: 'Удалить пользователя',
                parameters: [{ $ref: '#/components/parameters/UserId' }],
                responses: {
                    200: {
                        description: 'Удалено',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        message: { type: 'string', example: 'Пользователь успешно удален' },
                                        id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                                    },
                                },
                            },
                        },
                    },
                    400: { $ref: '#/components/responses/BadRequest' },
                    404: { $ref: '#/components/responses/NotFound' },
                    500: { $ref: '#/components/responses/ServerError' },
                },
            },
        },
    },
    components: {
        parameters: {
            UserId: {
                name: 'id',
                in: 'path',
                required: true,
                description: 'MongoDB ObjectId (24 hex-символа)',
                schema: { type: 'string', pattern: '^[0-9a-fA-F]{24}$' },
            },
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    _id: { type: 'string', description: 'ObjectId' },
                    first_name: { type: 'string' },
                    last_name: { type: 'string' },
                    age: { type: 'integer', nullable: true },
                    created_at: { type: 'integer', description: 'Unix timestamp (сек)' },
                    updated_at: { type: 'integer', description: 'Unix timestamp (сек)' },
                },
            },
            UserInput: {
                type: 'object',
                required: ['first_name', 'last_name'],
                properties: {
                    first_name: { type: 'string' },
                    last_name: { type: 'string' },
                    age: { type: 'integer', nullable: true },
                },
            },
            UserPatch: {
                type: 'object',
                properties: {
                    first_name: { type: 'string' },
                    last_name: { type: 'string' },
                    age: { type: 'integer', nullable: true },
                },
            },
            ErrorBody: {
                type: 'object',
                properties: { error: { type: 'string' } },
            },
        },
        responses: {
            BadRequest: {
                description: 'Некорректный запрос',
                content: {
                    'application/json': { schema: { $ref: '#/components/schemas/ErrorBody' } },
                },
            },
            NotFound: {
                description: 'Не найдено',
                content: {
                    'application/json': { schema: { $ref: '#/components/schemas/ErrorBody' } },
                },
            },
            ServerError: {
                description: 'Ошибка сервера',
                content: {
                    'application/json': { schema: { $ref: '#/components/schemas/ErrorBody' } },
                },
            },
        },
    },
};
