const express=require("express")
const { createOrder, verifyPayment } = require("../../../controller/payment.controller")
const router=express.Router()

router.post("/createOrder",createOrder)

router.post("/verifyPayment",verifyPayment)


module.exports=router