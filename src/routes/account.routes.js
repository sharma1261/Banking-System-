const express=require("express")
const authmiddleware=require("../middleware/auth.middleware")
const accountController =require("../controllers/account.controller")


const router=express.Router()

/**
 * -post /api/accounts
 * -create a new account
 * protected route 
 */


router.post("/",authmiddleware.authmiddleware,accountController.createAccountController)
module.exports=router 