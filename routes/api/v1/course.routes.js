const express = require("express")
const { getAllCourses, addCourses, deleteCourse, editCourse, getCourse, searchbyname, search } = require("../../../controller/courses.controller")
const router = express.Router()
const upload = require("../../../middleware/upload")
const validate = require("../../../middleware/validate")
const { addCourseSchema, updateCourseSchema, deleteCourseSchema } = require("../../../validation/course.validate")
const auth = require("../../../middleware/auth")

router.use(express.json())

router.get('/getCourse/:_id', getCourse)

router.get('/getAllCourse', getAllCourses)

router.get('/getCourseByName/:name', searchbyname)

router.get('/search', search)

router.post('/postCourse',
    validate(addCourseSchema),
    // auth(['user', 'admin', 'teacher']),
    upload.array('course_img', 6),
    addCourses)

router.put('/updateCourse/:_id',
    validate(updateCourseSchema),
    // auth(['user', 'admin', 'teacher']),
    upload.array('course_img', 6),
    editCourse
)

router.delete(
    '/deleteCourse/:_id',
    validate(deleteCourseSchema),
    // auth(['user', 'admin', 'teacher']),
    deleteCourse
)



module.exports = router