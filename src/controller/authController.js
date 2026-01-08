const Admin= require("../model/adminModel.js")
const mongoose=require("mongoose")
const jwt =require("jsonwebtoken")
const bcrypt=require('bcryptjs')


const generateToken=(id)=>{

return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"1d"})
}
const register =async(req,res)=>{
    const {username,password}=req.body;
    try{
        const adminExists=await Admin.findOne({})
        if(adminExists) {
            return res.status(400).json({message:"Admin Already exist.Only one admin allowed"})
        }
        const admin= await Admin.create({username,password})
        res.status(201).json({
            message:"Admin registered successfully",
            token :generateToken(admin._id)
        })
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
    

}
const login=async(req,res)=>{
    const {username,password}=req.body;

    try{
        const admin=await Admin.findOne({username})
    if(!admin){
       return res.status(400).json({message:"Invalid Credential"})
    }
    const isMatch=await bcrypt.compare(password,admin.password)
    if(!isMatch){
        return res.status(400).json({message:"Invalid Credential"})
    }
    res.status(200).json({
        message:"Login Successful",
        token:generateToken(admin._id)
    })
}
catch(err){
    res.status(500).json({message:err.message})

}
}
module.exports={register,login,generateToken}