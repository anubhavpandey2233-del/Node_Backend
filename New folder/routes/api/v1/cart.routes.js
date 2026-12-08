const express = require("express")
const { addCart, getAllCart, deleteCart, getLoginUserCart,  } = require("../../../controller/cart.controller")

const router = express.Router()

router.use(express.json())

router.post("/addCart",addCart)
router.get("/getAllCart",getAllCart)
router.get("/getLoginUserCart/:user_id",getLoginUserCart)
router.delete("/deleteCart/:_id",deleteCart)

module.exports = router