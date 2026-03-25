import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";
export const authMiddleware=async(req,res,next)=>{
    try{

        let token;
        if(req.cookies.jwt || req.cookies){
            token=req.cookies.jwt || req.cookies
        }
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
          token=req.headers.authorization.split(" ")[1];   
        }
        if(!token){
            return res.status(401).send({success:false,message:"Unauthorized"});
        }
        const decoded=jwt.verify(token,process.env.JWT_TOKEN);
        const user=await prisma.user.findUnique({where:{id:decoded.userId}});
        if(!user){
            return res.status(401).send({success:false,message:"Unauthorized"});
        }
        req.user=user;
        next();

    }
    catch(error){
        console.log(error)
        return res.status(401).json({success:false,message:"Unauthorized"})
    }
}