import crypto from 'crypto'
import jwt from 'jsonwebtoken'

const generateAccessToken=(payload)=>{
   return jwt.sign(payload,process.env.ACCESS_SECRET_KEY,{
      expiresIn:process.env.ACCESS_SECRET_KEY_EXPIRES_IN || "15m" 
    })
}

const verifyAccessToken=(token)=>{
   return jwt.verify(token,process.env.ACCESS_SECRET_KEY)



}

const generateRefreshToeken=(payload)=>{
    return jwt.sign(payload,process.env.REFRESH_SECRET_KEY,{
        expiresIn:process.env.REFRESH_SECRET_KEY_EXPIRES_IN || "7d"

    })
}
const verifyRefreshToken=(token)=>{
    return jwt.verify(token,process.env.REFRESH_SECRET_KEY)
}


export {
    generateAccessToken,
    generateRefreshToeken,
    verifyAccessToken,
    verifyRefreshToken


}