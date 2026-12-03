const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const registerUser = async(req,res)=>{
    try{
        const { name, email, password, role}=req.body

        // if(!name || !email || !password || !age){
        //     return res.status(400).json({
        //     success: false,
        //     message: "Please enter all fields"
        //     })
        // }

        const extinguisher =await User.findOne({email})
        console.log(extinguisher)
        if(extinguisher){
            return res.status(409).json({
                success: false,
                message: "User already exists",
                data : email
            })

        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data= new User({
            name,
            email,
            password : hashedpassword,
            role
        })


        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })
    }catch(error){

    console.log("Registration Error:", error);

    if(error.name === "ValidationError"){
        return res.status(400).json({
            success: false,
            message: "Validation Error",
            data: error.message
        });
    }

    if(error.code === 11000){
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error.message
    });
}
}
const loginUser = async(req,res)=>{
    try{
        const { email,password}=req.body;
        const user = await User.findOne({ email});
        if(!user){
            return res.status(400).json({
                success: false,
                message: "Email not found"
            });
        }

        const validpassword=await bcrypt.compare(
            password, user.password);

        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token=jwt.sign(
            {
            id:user._id,
            role:user.role
        }, 
        process.env.JWT_SECRET,{
            expiresIn:"1d"
        }
    )
        res.status(200).json({
            success: true,
            message: "Login successful!!",
            token:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Login failed"
        });
    }
}

const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message: "Failed to fetch users",
            data:error
        })
    }
}

module.exports = {registerUser, loginUser, getusers}