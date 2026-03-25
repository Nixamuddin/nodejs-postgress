import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';
import { generateToken } from '../utils/generateToken.js';
export const register=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"Please enter all details"
            
            })
        }
     const existingUser=await prisma.user.findUnique({
        where:{
            email:email
        }
     });
     if(existingUser){
        return res.status(400).json({
          success:false,
          message:"User already exists"  
        })     
    }
const hashpassword=await bcrypt.hash(password,10);
const user=await prisma.user.create({
    data:{
        name:name,
        email:email,
        password:hashpassword
    }
})
res.status(201).send({
    success:true, message:"User successfully registered",
    user:{
        id:user.id,
        name:user.name,
        email:user.email
    }
})
    }
    catch(error){
        console.log("error while registering user", error)
    }
}

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Please enter all details"
            
            })
        }
     const existingUser=await prisma.user.findUnique({
        where:{
            email:email
        }
     });
     if(!existingUser){
        return res.status(400).json({
          success:false,
          message:"User does not exist"  
        })     
    }
const isMatch=await bcrypt.compare(password,existingUser.password)
if(!isMatch){
    return res.status(400).json({
      success:false,
      message:"Invalid credentials"  
    })
}
const token=await generateToken(existingUser.id,res);

res.status(200).send({
    success:true, message:"User successfully logged in",
    user:{
        id:existingUser.id,
        name:existingUser.name,
        email:existingUser.email
    },
    token:token
})
}
    catch(error){
        console.log("error while login user", error)
    }
}