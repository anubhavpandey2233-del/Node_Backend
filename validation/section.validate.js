
const Joi = require("joi")

const addSectionSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).required(),
        course_id: Joi.string().length(24).required(),
        name: Joi.string().min(3).max(50).trim().required(),
        description: Joi.string().trim().optional()
    })
}

const updateSectionSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).optional(),
        course_id: Joi.string().length(24).optional(),
        name: Joi.string().min(3).max(50).trim().optional(),
        description: Joi.string().trim().optional()
    }),
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

const deleteSectionSchema = {
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

module.exports = {
    addSectionSchema,
    updateSectionSchema,
    deleteSectionSchema
}
