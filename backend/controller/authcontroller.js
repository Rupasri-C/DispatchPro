const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req,res)=>{
    try{
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({email});

        console.log(existingUser);

        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedpassword = await bcrypt.hash(password,10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            role
        });

        await data.save();

        return res.status(201).json({
            success: true,
            message: "Data stored successfully!!",
            data: data
        });

    }catch(error) {
    console.log("BACKEND ERROR:", error.stack);

    return res.status(500).json({
        success: false,
        message: error.message,
        stack: error.stack
    });
}
};

const loginUser = async(req,res,next)=>{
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
       next(error);
    }
}


module.exports = {registerUser, loginUser}