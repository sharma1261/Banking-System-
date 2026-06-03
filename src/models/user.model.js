const mongoose=require("mongoose")
const bcrypt=require("bcryptjs")

const userschema= new mongoose.Schema({
    email:{
        type:String,
        required:[true,"email is required for creating a user "],
        trim :true,
        lowercase:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "Invalid email address"
        ],
        unique:[true,"Email already Exist"]
    },
    name:{
        type:String,
        required:[true,"Name is Required for creating a new account "]

    },
    password:{
        type:String,
        required:[true,"passwordis required for creating an account "],
        minlength:[6,"password should contain more than 6 characters "],
        select:false      // by setting it false no query can access it 
    } 
       
},{
     timestamps:true
    
})

userschema.pre("save",async function (){
    if (!this.isModified("password")){
        return 
    }

    const hash =await bcrypt.hash(this.password,10)
    this.password=hash
     return
})

userschema.methods.comparePassword = async function(password){
    console.log(password,this.password)

    return await bcrypt.compare(password,this.password)// it return true of password matches or it return false if it not matches 
}

const userModel=mongoose.model("user",userschema)

module.exports=userModel