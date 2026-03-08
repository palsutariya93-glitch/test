const mongoose = require('mongoose');

const userSchma = new mongoose.Schema({
    name: {
        type: String
    },
    email: {
        type: String,
        required: [true, 'Email address is required.'],
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required.'],
    }
});

module.exports = mongoose.model('user', userSchma);