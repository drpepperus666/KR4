const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        default: null,
    },
    created_at: {
        type: Number,
        default: () => Math.floor(Date.now() / 1000),
    },
    updated_at: {
        type: Number,
        default: () => Math.floor(Date.now() / 1000),
    },
}, {
    collection: 'users',
});

// Pre-save hook для обновления updated_at
userSchema.pre('save', function (next) {
    this.updated_at = Math.floor(Date.now() / 1000);
    next();
});

// Pre-findByIdAndUpdate hook для обновления updated_at
userSchema.pre('findByIdAndUpdate', function (next) {
    this.set({ updated_at: Math.floor(Date.now() / 1000) });
    next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;
