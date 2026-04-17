 import * as authService from "./auth.service.js";
 import apiResponse from "../../common/utils/api-response.js";
const register= async (req,res)=>{
   try{
   const user= await authService.UserReg(req.body)
  apiResponse.created(
   res,
   "registration sucessfull",
   user,
  )}
  catch(err){
   res.status(err.statusCode || 500).json({
      success: false,
      message: err.message
    })


  }


}

const login=async (req,res)=>{
  try{
    const {user,accessToken,refreshToken}=await authService.login(req.body)
    res.cookie("refreshToken",refreshToken,{
      httpOnly:true,
      secure:process.env.NODE_ENV==="production",
      sameSite:"strict",
      maxAge:7*24*60*60*1000

    })
    apiResponse.ok(
      res,
      "login sucessfull",
      {user,accessToken}
    )
  }
  catch(err){
   res.status(err.statusCode || 500).json({
      success: false,
      message: err.message
    })


  }

}

const logout=async (req,res)=>{
  await authService.logout(req.body.id)
  res.clearCookie("refreshToken");
  apiResponse.ok(res,"logged out sucessfully")
}


export {register,login,logout}