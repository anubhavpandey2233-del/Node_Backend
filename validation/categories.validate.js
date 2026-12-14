const Joi = require("joi")

const addCategorySchema = {
    body: Joi.object().keys({
        name: Joi.string().min(3).max(50).trim().required(),
        description: Joi.string().required(),
        category_img: Joi.any().optional()
    })
}

const updateCategorySchema = {
    body: Joi.object().keys({
        name: Joi.string().min(3).max(50).optional(),
        description: Joi.string().optional(),
        category_img: Joi.any().optional()
    }),
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}
const deletCategorySchema = {
    params: Joi.object().keys({
        _id: Joi.string().length(24).required()
    })
}
module.exports = {
    addCategorySchema,
    updateCategorySchema,
    deletCategorySchema
}