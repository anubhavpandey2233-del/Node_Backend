const express = require("express")
const { getAllCategories, addCategories, deleteCategories, editCategories, getCategory, searchbyname } = require("../../../controller/categories.controller")
const upload = require("../../../middleware/upload")
// const auth = require("../../../middleware/auth")
const validate = require("../../../middleware/validate")
const { addCategorySchema, updateCategorySchema,deletCategorySchema } = require("../../../validation/categories.validate")
const router = express.Router()

router.use(express.json())


router.get('/getCategory/:_id', getCategory)

router.get('/getAllCategory', 
    // auth(['user', 'admin', 'teacher']), 
    getAllCategories)

router.post('/postCategory',
    validate(addCategorySchema),
    // auth(['user', 'admin', 'teacher']),
    upload.single('category_img'),
    addCategories
) //upload.single uploads only single img

router.put(
    '/updateCategory/:_id',
    validate(updateCategorySchema),
    // auth(['user', 'admin', 'teacher']),
    upload.single('category_img'),
    editCategories
)


router.delete(
    '/deleteCategory/:_id',
    validate(deletCategorySchema),
    // auth(['user', 'admin', 'teacher']),
    deleteCategories
)

router.get('/searchbyname/:name', searchbyname)

module.exports = router