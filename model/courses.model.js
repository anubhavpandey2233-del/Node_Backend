
const Joi = require("joi")

const addCourseSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).required(),
        name: Joi.string().min(3).max(50).trim().required(),
        description: Joi.string().trim().optional(),
        fees: Joi.number().required(),
        level: Joi.string().trim().optional(),
        language: Joi.string().trim().optional(),
        course_img: Joi.array().optional(),
        isActive: Joi.boolean().optional()
    })
}

const updateCourseSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).optional(),
        name: Joi.string().min(3).max(50).trim().optional(),
        description: Joi.string().trim().optional(),
        fees: Joi.number().optional(),
        level: Joi.string().trim().optional(),
        language: Joi.string().trim().optional(),
        course_img: Joi.array().optional(),
        isActive: Joi.boolean().optional()
    }),
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

const deleteCourseSchema = {
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

module.exports = {
    addCourseSchema,
    updateCourseSchema,
    deleteCourseSchema
}
