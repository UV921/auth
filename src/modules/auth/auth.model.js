import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        minlength:2,
        maxlength:50,
        required:[true,"name is required"]

    },
    email:{
        type:String,
        trim:true,
        required:[true,"email is required"],
        unique:true,
        lowecase:true,
    
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:8,
        select:false,


    },
    role:{
        type:String,
        enum:["customer","seller","admin","support"],
        default:"customer",
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    refreshToken:{type:String,select:false},
    

})
//hash password before saving 
userSchema.pre("save",async function(){
    if(!this.isModified("password")) return 
    this.password=await bcrypt.hash(this.password,12)
})
userSchema.methods.comparePassword= async function(candidatePassword){
    return bcrypt.compare(candidatePassword,this.password)
    
}

export default mongoose.model("User",userSchema);