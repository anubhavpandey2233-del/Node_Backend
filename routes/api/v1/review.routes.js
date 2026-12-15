const express = require("express")
const { getAllReviews, deleteReviews, insertReviews, updateReviews } = require("../../../controller/reviews.controller")

const router = express.Router()

router.use(express.json())

// router.get('/reviews/:_id', getCourse)

router.get('/getAllReviews', getAllReviews)

router.post('/insertReviews', insertReviews)

router.put('/updateReviews/:id', updateReviews)

router.delete(  '/deleteReviews/:id', deleteReviews)

module.exports = router