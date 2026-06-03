// here the server can be started and also we are using require instead of the import because every company is using const because it is old schooland companies have used it already
require("dotenv").config()
const app=require('./src/app')
const connectdb=require("./src/config/db")

connectdb()


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})