import { Router } from "express";
import * as controller from './auth.controller.js';
import { authenticate } from "./auth.middleware.js";


const router= Router();

// router.get('/',);
router.post("/register",controller.register)
router.post("/login",controller.login)
router.post("/logout",function(req,res,next){console.log("logout"),next()},authenticate,function(req,res,next){console.log("logout2"),next()},controller.logout)

export default router