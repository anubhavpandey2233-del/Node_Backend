
const Joi = require("joi")

const addContentSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).required(),
        course_id: Joi.string().length(24).required(),
        section_id: Joi.string().length(24).required(),
        type: Joi.string().trim().required(),
        name: Joi.string().min(3).max(50).trim().required(),
        order: Joi.number().required(),
        description: Joi.string().trim().optional(),
        content_file: Joi.string().trim().optional()
    })
}

const updateContentSchema = {
    body: Joi.object().keys({
        category_id: Joi.string().length(24).optional(),
        course_id: Joi.string().length(24).optional(),
        section_id: Joi.string().length(24).optional(),
        type: Joi.string().trim().optional(),
        name: Joi.string().min(3).max(50).trim().optional(),
        order: Joi.number().optional(),
        description: Joi.string().trim().optional(),
        content_file: Joi.string().trim().optional()
    }),
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

const deleteContentSchema = {
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}

module.exports = {
    addContentSchema,
    updateContentSchema,
    deleteContentSchema
}
