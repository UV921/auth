import ApiError from "../../common/utils/api-error.js";
import { verifyAccessToken } from "../../common/utils/jwt.utils.js";

import User from "./auth.model.js"





const authenticate=async (req,res,next)=>{
    //jo user logout pai click krega 
    //toh first hamey check krna hai ky user have acess token ?
    //if yes then we allwoed him to do the service
    let token;
    if(req.headers.authorization?.startsWith("Bearer")){
        token =req.headers.authorization.split(" ")[1]

    }
    if(!token) throw ApiError.unauthorized("not authenticated")
 
    
    const decoded=verifyAccessToken(token);

    const user= await User.findById(decoded.id)
    if(!user) throw ApiError.unauthorized("user no longer  exist ")

       
    
    req.user={
        id:user._id,
        role:user.role,
        name:user.name,
        email:user.email


    }
    next();

    


    
}
export {authenticate}