// config the server :- which middlewares we are using and how mny types of api are there can be cecked in ap.js
// but we can not start the server here we export the modules in server.js 
const express=require("express")
const cookieParser=require("cookie-parser")


const authRouter=require("./routes/auth.route")



const app=express()

app.use(express.json())
app.use(cookieParser())  // req.body data can not be read directly therefore we use this middleware to read the req.body data 


app.use("/api/auth",authRouter)






module.exports=app