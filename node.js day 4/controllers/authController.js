import User from '../models/userModel.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const register = async (req,res)=>{
    try {
        const {name, email, password} =req.body
        const hashpassword = await bcrypt.hash(password,10)
        const user = await User.create({
            name,
            email,
            password:hashpassword
        })

        return res.status(201).json({
            message:"user register sussfully",
            data:user
        })
    } catch (error) {
        if(error.code === 1100){  //11000 → MongoDB duplicate key error.
            return res.status(409).json({   //409 → Conflict.
                 message: "Email already exists"
            })
        }
        res.status(500).json({
            message:error.message
        })
    }
}

export const login = async (req,res)=>{
    try {
        const {email,password} = req.body
        const user = await User.findOne({email});
        if(!user) {
            return res.status(401).json({
                message:"user not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({
                message:"password incorrect"
            })
        }

        const token =jwt.sign(  //jwt.sign() → Token create pannum.
    { userId: user._id,  //user._id → Login panna user-oda ID.
         role: user.role  //role – User user-ah illa admin-ah nu token-la store aagum.

     },  
    process.env.JWT_SECRET,  //process.env.JWT_SECRET → Secret key.
    { expiresIn: "1d" }  //- expiresIn: "1d" → One day-la token expire aagum.
);
 
return res.status(200).json({
    message: "Login successful",
    token: token
});
    } catch (error) {
     res.status(500).json({
        message:error.message
     })   
    }
}