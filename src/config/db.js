const mongoose=require("mongoose")

function connectdb(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("server is connected to db ")
    })
    .catch(err=>{
        console.log("error connecting to db")
        process.exit(1)      // if the connection do not occur then we stop the sever by this command because ifthe server is not connected to db then it will ony consume our resources 

    })
}

module.exports=connectdb