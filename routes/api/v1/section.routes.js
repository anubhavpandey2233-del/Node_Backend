const express = require("express")
const { getAllSection, addSection, editSection, deleteSection, getCatToCourse } = require("../../../controller/section.controller")
const validate = require("../../../middleware/validate")
const { addSectionSchema, deleteSectionSchema, updateSectionSchema } = require("../../../validation/section.validate")
const auth = require("../../../middleware/auth")
const router = express.Router()

router.use(express.json())

router.get('/getSection', getAllSection)
router.get('/getCatToCourse/:_id', getCatToCourse)

router.post(
    '/postSection',
    validate(addSectionSchema),
    auth(['user', 'admin', 'teacher']),
    addSection
)

router.put(
    '/updateSection/:_id',
    validate(updateSectionSchema),
    auth(['user', 'admin', 'teacher']),
    editSection
)

router.delete(
    '/deleteSection/:_id',
    validate(deleteSectionSchema),
    auth(['user', 'admin', 'teacher']),
    deleteSection
)
module.exports = router