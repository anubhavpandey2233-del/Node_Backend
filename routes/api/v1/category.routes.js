const express = require("express")
const { getAllCategories, addCategories, deleteCategories, editCategories, getCategory, searchbyname } = require("../../../controller/categories.controller")
const upload = require("../../../middleware/upload")
const auth = require("../../../middleware/auth")
const router = express.Router()

router.use(express.json())


router.get('/getCategory/:_id', getCategory)

router.get('/getAllCategory', auth(['user', 'admin', 'teacher']), getAllCategories)

router.post('/postCategory', upload.single('category_img'), auth(['user', 'admin', 'teacher']), addCategories) //upload.single uploads only single img

router.put(
    '/updateCategory/:_id',
    // auth(['user', 'admin', 'teacher']),
    upload.single('category_img'),
    editCategories
)

router.delete('/deleteCategory/:_id',  auth(['user', 'admin', 'teacher']),deleteCategories)

router.get('/searchbyname/:name', searchbyname)

module.exports = router