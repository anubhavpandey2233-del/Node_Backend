const express=require("express")
const router=express.Router()

const categoryRoute=require("./category.routes")
const courseRoute=require("./course.routes")
const sectionRoute=require("./section.routes")
const contentRoute=require("./content.routes")
const cartRoute=require("./cart.routes")
const userRoute=require("./user.routes")
const reviewsRoute=require("./review.routes")
const paymentRoute=require("./payment.routes")
const walletRoute=require("./wallet.routes")
const companyRoute=require("./company.routes")


router.use("/category",categoryRoute)
router.use("/course",courseRoute)
router.use("/section",sectionRoute)
router.use("/content",contentRoute)
router.use("/cart",cartRoute)
router.use("/user",userRoute)
router.use("/review",reviewsRoute)
router.use("/payment",paymentRoute)
router.use("/wallet",walletRoute)
router.use("/company",companyRoute)

module.exports=router