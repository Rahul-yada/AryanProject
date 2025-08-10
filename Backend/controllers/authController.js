import userModel from "../model/userModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import validator from "validator"
import documentModel from "../model/documentModel.js";
import versionModel from "../model/versionModel.js";

export const register = async(req,res) =>{    
    try {
        const { username,email,password} = req.body;
        
        if(!username || !email || !password){
            return res.status(400).json({success:false,message:"All fields are required !"})
        }

        if(!validator.isEmail(email)){            
            return res.status(400).json({success:false,message:"Invalid email format !"})
        }

        const existingUser = await userModel.findOne({email})

        if(existingUser){
            return res.status(400).json({success:false,message:"User with this email already exists !"})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new userModel({
            username,
            email,
            password:hashedPassword
        })

        await newUser.save();

        res.status(201).json({success:true, message:"User registered successfully",user:newUser})

    } catch (error) {
        console.log(error);
        res.status(500).json({success:false ,message:"Internal server error !"})
    }
}

export const login = async(req,res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({success:false,message:"All fields are required !"})
        }

        const user = await userModel.findOne({email});

        if(!user){
            return res.status(404).json({success:false,message:"User not found !"})
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({success:false,message:"Invalid credentials !"})
        }

        const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET, {expiresIn:'1h'})

        res.status(200).json({success:true, message:"Logged in successfully", token, ...user._doc})
    } catch (error) {
        res.status(500).json({success:false , message:error.message})
    }
}

