import User from "../models/userModel.js";
import validator from "validator"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET
const TOKEN_EXPIRES = '24h'

const createToken = (userId)=>{
    jwt.sign({id:userId} , JWT_SECRET , {expiresIn : TOKEN_EXPIRES})
}
//Register a user 

export const registerUser = async(req , res)=>{
    const {name , email , password} = req.body
    if(!name || !email || !password){
        return res.status(400).json({
            success: false,
            message:"All fields are required "})
    }
    if(!validator.isEmail(email)){
        return res.status(400).json({
            success:false,
            message:"Invalid Email"
        })
    }

    if(password.length <8){
        return res.status(400).json({
            success:false,
            message:"Enter a strong password"
        })
    }
    try {
        if(await User.findOne({email})){
            return res.status(409).json({
                success:false,
                message: "User already registered"
            })
        }
        const hashed = await bcrypt.hash(password , 10)
        const user = await User.create({name, email, password:hashed})
        const token = createToken(user._id)
        res.status(201).json({
            success:true,
            token,
            user:{id: user._id , name: user.name , email: user.email}
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
}