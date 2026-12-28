const express = require("express")
const { getAllContent, getContent, deleteContent, editContent, searchbyname, addContent } = require("../../../controller/content.controller")
const router = express.Router()
const upload = require("../../../middleware/upload")
const validate = require("../../../middleware/validate")
const auth = require("../../../middleware/auth")
const { addContentSchema, updateContentSchema, deleteContentSchema } = require("../../../validation/content.validate")
router.use(express.json())

router.get('/getAllContent', getAllContent)
router.get('/getContent/:_id', getContent)

router.post('/postContent',
    validate(addContentSchema),
    // auth(['user', 'admin', 'teacher']),
    upload.single('content_file'),
    addContent
)

router.put(
    '/updateContent/:_id',
    validate(updateContentSchema),
    // auth(['user', 'admin', 'teacher']),
    editContent
)

router.delete(
    '/deleteContent/:_id',
    validate(deleteContentSchema),
    // auth(['user', 'admin', 'teacher']),
    upload.single('content_file'),
    deleteContent
)
router.get('/searchbyname/:name', searchbyname)
module.exports = router