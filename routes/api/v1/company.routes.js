const express=require('express')
const { getAllComapany, AddComapny, deleteComapany } = require('../../../controller/company.controller')
const router=express.Router()

router.get("/getAllComapany",getAllComapany)
router.post("/AddComapny",AddComapny)
router.delete("/deleteComapany/:_id",deleteComapany)

   
module.exports=router