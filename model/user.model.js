
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true
        },
        email: {
            type: String,
            trim: true
        },
        password: {
            type: String,
            trim: true,
        },
        isforgot: {
            type: Boolean,
            default: false
        },
        social_id: {
            type: String
        },
        number: {
            type: String,
            trim: true,
        },
        otp: {
            type: Number,
        },
        role: {
            type: String,
            default: 'user'
        },
        refreshToken: {
            type: String,
            trim: true,
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        active: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

const Users = mongoose.model('users', userSchema);

module.exports = Users;
