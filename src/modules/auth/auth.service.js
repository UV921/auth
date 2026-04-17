import User from "./auth.model.js";
import crypto from 'crypto'
import bcrypt from 'bcrypt'
import ApiError from "../../common/utils/api-error.js";
import {generateAccessToken,generateRefreshToeken, verifyAccessToken,verifyRefreshToken} from "../../common/utils/jwt.utils.js";




//ky krna hai user email,name,password dega we have to check ky email
//exist krti hai? yes toh error otherwise save in db

//hashing refresh token and save in db
const  hashed=(token)=>crypto.createHash("sha256").update(token).digest("hex")


const UserReg= async ({email,name,password,role})=>{
    const existing= await User.findOne({email});
    if(existing) {
        throw ApiError.conflict("email already exist")
        
    }
    const hashpassword=await bcrypt.hash(password,10)
    const user= await User.create({
        name,
        email,
        password:hashpassword,
        role,

    })
 const userObj=user.toObject() 
 delete userObj.password  
 return userObj

}

const login=async ({email,password})=>{
    const user=await User.findOne({email}).select("+password")
    if(!user) throw ApiError.unauthorized("invalid email or password")
    
    const isMatch = await user.comparePassword(password);
    if(isMatch) throw ApiError.unauthorized("inavalid email or password")

    const accessToken=generateAccessToken({id:user._id,role:user.role})
    const refreshToken=generateRefreshToeken({id:user._id})

    //hash the refresh token and save that in db 
    user.refreshToken=hashed(refreshToken);
    await user.save({validateBeforeSave:false})


    const userobj=user.toObject()
    delete userobj.password
    delete userobj.refreshToken

    return {user:userobj,accessToken,refreshToken}




        

}
const refresh= async (token)=>{
    if(!token) throw ApiError.unauthorized("refreshtoken is missing")
    
    const decode= verifyRefreshToken(token)

    const user = await User.findById(decode.id).select("+refreshToken")
    if(!user) throw ApiError.unauthorized("user no longer exist ")

    if(user.refreshToken!==hashed(token)) throw ApiError.unauthorized("invalid refresh token ,please login again") 
        
    const acessToken = generateAccessToken({id:user._id,role:user.role})
    
    return {acessToken}
}

const logout=async (userId)=>{
await User.findById(userId,{refreshToken:null})

}

export {UserReg,login,refresh,logout}