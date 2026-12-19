const express=require('express')
const { transaction } = require('../../../controller/wallet.controller')
const router=express.Router()

router.post("/transaction",transaction)



module.exports=router