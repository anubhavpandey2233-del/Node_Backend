const mongoose = require('mongoose');

const coursesSchema = new mongoose.Schema(
    {
        category_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Categories",
            required: true
        },
        company_id: {
            type: mongoose.Types.ObjectId,
            ref: "Company",
        },
        name: {
            type: String,
            required: true,
            trim: true,

        },
        description: {
            type: String,
            trim: true,
        },
        fees: {
            type: Number,
            required: true,
            trim: true
        },
        level: {
            type: String,
            trim: true,
        },
        language: {
            type: String,
            trim: true,
        },
        course_img: [{
            public_id: {
                type: String,
            },
            url: {
                type: String,
            }
        }],
        isActive: {
            type: Boolean
        },

    },
    {
        timestamps: true,
        versionKey: false
    }
);

const Courses = mongoose.model('Courses', coursesSchema);

module.exports = Courses