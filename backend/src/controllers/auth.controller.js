const userModel=require("../models/user.model");
const tokenBlackListModel=require("../models/blacklist.model");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");


/**
 * @name registerUserController
 * @description Controller to handle user registration
 * @route POST /api/auth/register
 * @access Public
 *  
 */
async function registerUserController(req,res){
    const {username,email,password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({message:"username,email and password are required"});
    }
    const isUserAlreadyExist=await userModel.findOne({
        $or:[{username},{email}]
    });
    if(isUserAlreadyExist){
        return res.status(400).json({message:"username or email already exists"});
    }
    const hash=await bcrypt.hash(password,10);
    const user=await userModel.create({
        username,
        email,
        password:hash
    })
    const token=jwt.sign(
        {id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
        
    )
    res.cookie("token",token);
    res.status(201).json(
        {
            message:'user registered successfully',
            user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
        }
    )
}
/**
 * @name loginUserController
 * @description Controller to handle user login
 * @route POST /api/auth/login
 * @access Public
 *  
 */
 
async function loginUserController(req,res){
    const {email,password}=req.body;
    const user =await userModel.findOne({email}); 
    if(!user){
        return res.status(400).json({message:"invalid email or password"});
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(400).json(
            {
                message:"invalid email or password"
            }
        )
    }
    const token=jwt.sign(
        {id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
        
    )
    res.cookie("token",token);
    res.status(200).json(
        {
            message:'user loggedin successfully',
            user:{
                id:user._id,
                username:user.username,
                email:user.email
            }
        }
    )

}
/**
 * @name logoutUserController
 * @description clear token fromcookie and add token to blacklist
 * @route GET /api/auth/logout
 * @access Public
 *  
 */

async function logoutUserController(req,res){
    const token=req.cookies.token;
    if(token){
        await tokenBlackListModel.create({token});
    }
    res.clearCookie("token");
    res.status(200).json({message:"user logged out successfully"});
}   
/**
 * @name getMeController
 * @description Get the current logged-in user's information
 * @route GET /api/auth/get-me
 * @access Private
 */
async function getMeController(req,res){
    const user=await userModel.findById(req.user.id);
    //req.user.id is from middleware whatever data we get from reading token saved in decoded set to req.user  new property forward req to controller
    res.status(200).json({
        message:"user fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email

        }
    });
}
module.exports={registerUserController,loginUserController,logoutUserController,getMeController};