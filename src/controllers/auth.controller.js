const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")
const emailservice = require('../services/email.service')


/**
* - user register controller  
* -post api/auth/register*
*/ 
async function userRegisterController(req,res){
    const {email,password,name}=req.body

    const isExist =await userModel.findOne({
        email:email
    })

    if (isExist){
        return res.status(422).json({
            messgae:"user already exist with this email.",
            status:"failed"
        }) 
    }

    const user =await userModel.create({
        email,password,name
    })

    const token =jwt.sign({userId:user.id},process.env.JWT_SECRET,{expiresIn:"3d"})
    res.cookie("token",token)

    res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },token
    })
    await emailservice.SendRegisterEmail(user.email,user.name)

}

/**
 * -user login controller 
 * -post/api/auth/login
 */

async function userLoginController(req,res){
    const {email,password}=req.body
    const user=await userModel.findOne({email}).select("+password")

    if (!user){
        return res.status(401).json({
            message:"email  in invalid "
        })
    }

    const isvalidpassword=await user.comparePassword(password)
    console.log(isvalidpassword)
    if (!isvalidpassword){
         return res.status(401).json({
            message:" password in invalid "
        })
    }

    const token =jwt.sign({userId:user.id},process.env.JWT_SECRET,{expiresIn:"3d"})
    res.cookie("token",token)

    res.status(200).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },token
    })

}

module.exports={
    userRegisterController,
    userLoginController
}
