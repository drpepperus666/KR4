const express = require('express');
const User = require('../models/User');

const router = express.Router();

// POST /api/users - Создание нового пользователя
router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, age } = req.body;

        if (!first_name || !last_name) {
            return res.status(400).json({
                error: 'first_name и last_name обязательны',
            });
        }

        const currentTimestamp = Math.floor(Date.now() / 1000);
        const user = new User({
            first_name,
            last_name,
            age: age || null,
            created_at: currentTimestamp,
            updated_at: currentTimestamp,
        });

        await user.save();
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/users - Получение списка пользователей
router.get('/', async (req, res) => {
    try {
        const users = await User.find().sort({ _id: 1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/users/:id - Получение конкретного пользователя
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Проверка валидности MongoDB ObjectId
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Некорректный ID пользователя' });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PATCH /api/users/:id - Обновление информации пользователя
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { first_name, last_name, age } = req.body;

        // Проверка валидности MongoDB ObjectId
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Некорректный ID пользователя' });
        }

        const updateData = {};
        if (first_name) updateData.first_name = first_name;
        if (last_name) updateData.last_name = last_name;
        if (age !== undefined) updateData.age = age;

        const user = await User.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE /api/users/:id - Удаление пользователя
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Проверка валидности MongoDB ObjectId
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Некорректный ID пользователя' });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json({ message: 'Пользователь успешно удален', id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
