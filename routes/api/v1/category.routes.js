const express = require("express")
const { getAllCategories, addCategories, deleteCategories, editCategories, getCategory, searchbyname } = require("../../../controller/categories.controller")
const upload = require("../../../middleware/upload")
const auth = require("../../../middleware/auth")
const router = express.Router()

router.use(express.json())


router.get('/getCategory/:_id', getCategory)

router.get('/getAllCategory', auth(['user', 'admin', 'teacher']), getAllCategories)

router.post('/postCategory', upload.array('category_img', 6), auth(['user', 'admin', 'teacher']), addCategories) //upload.single uploads inly single img

router.put('/updateCategory/:_id',  auth(['user', 'admin', 'teacher']),editCategories)

router.delete('/deleteCategory/:_id',  auth(['user', 'admin', 'teacher']),deleteCategories)

router.get('/searchbyname/:name', searchbyname)

module.exports = router