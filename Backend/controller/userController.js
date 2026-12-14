const Users = require('../model/userModel')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
const {v4:uuid} = require('uuid')
const {OAuth2Client} = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

const createUser = async (req, res) => {
    try {
        const { name, email, password, phone,role } = req.body
        if (!email && !phone) {
            return res.status(400).json({ message: "Email and Phone both are required" })
        }
        let hashPassword =await bcryptjs.hash(password, 10)
        const user = await new Users({
            name: name,
            email: email,
            password: hashPassword,
            phone: phone,
            role:role
        }).save()
        res.status(200).json({
            success: true, message: "User Created Successfully"
            , data: user
        });
    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            success: false, message: "user is not created",
        })
    }
}

const getSingleUser = async (req, res) => {
    try {
        const id = req.user.id
        const user = await Users.findById(id)
        if (!user) {
            return res.status(404).json({
                success: false, message: "User not found"
            })
        }
        res.status(200).json({
            success: true, message: "User found", user
        })
    } catch (error) {
        res.status(500).json({
            success: false, message: "user is not found",
        })
    }
}

const getAllUser = async (req, res) => {
    try {
        const user = await Users.find()
        if (!user) {
            return res.status(404).json({
                success: false, message: "User not found"
            })
        }
        res.status(200).json({
            success: true, message: "User found", data: user
        })
    } catch (error) {
        res.status(500).json({
            success: false, message: "user is not found",
        })
    }
}

const loginUser = async(req,res)=>{
    try {
        const {email,password} = req.body
        const user = await Users.findOne({email})
        if(!user){
            return res.status(404).json({message:"User not found",success:false})
        }
        const hashPassword =await bcryptjs.compare(password,user.password) 
        if(!hashPassword){
            return res.status(400).json({message:"Invalid password",success:false})
        }
        const token = jwt.sign(
            {id:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        res.status(200).json({message:"User Login Successfully",token})

    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server error",success:false})
    }
}

const loginAdmin = async(req,res)=>{
    try {
        const {email,password} = req.body
        const user = await Users.findOne({email})
        if(!user){
            return res.status(404).json({message:"User not found",success:false})
        }
        if(user.role!='admin'){
            return res.status(404).json({message:"Invalid Email or Password"})
        }
        const hashPassword = await bcryptjs.compare(password,user.password) 
        if(!hashPassword){
            return res.status(400).json({message:"Invalid password",success:false})
        }

        // if(user.sessionId){
        //     return res.status(400).json({message:"Admin already logged in",success:false})
        // }
        const sessionId = uuid();

        user.sessionId=sessionId
        await user.save()

        const token = jwt.sign(
            {id:user._id,role:user.role,sessionId:sessionId},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        res.status(200).json({message:"User Login Successfully",token})

    } catch (error) {
        res.status(500).json({message:"Server error",success:false})
    }
}

// const refreshToken = async(req,res)=>{
//     try {
//         const user = await Users.findById(req.user.id)
//         if(req.user.sessionId!=user.sessionId){
//             return res.status(401).json({message:"Invalid session"})
//         }
//         const token = jwt.sign(
//             {id:req.user.id,role:req.user.role,sessionId:user.sessionId},
//             process.env.JWT_SECRET,
//             {expiresIn:"7d"}
//         )
//         res.json({message:"new token",token})
//     } catch (error) {
//         console.log(error)
//         res.json(error)
//     }
// }

const logoutAdmin = async(req,res)=>{
    try {
        const user = await Users.findById(req.user.id)
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        user.sessionId = null
        await user.save()
        res.status(200).json({message:"Logout Successfully",success:true})
    } catch (error) {
        res.status(500).json({message:"Server Error",error})
    }
}

const googlelogin = async(req,res)=>{
    try {
        const {credential} = req.body
        const ticket = await client.verifyIdToken({
            idToken:credential,
            audience:process.env.GOOGLE_CLIENT_ID
        })
        console.log("ticket",ticket);
        const payload = ticket.getPayload()
        console.log("payload",payload);
        let user = await Users.findOne({
            email:payload.email
        })
        if(!user){
            await Users.create({
                name:payload.name,
                email:payload.email,
                googleId:payload.sub
            })
            return res.status(200).json({message:"SignIn Succeesfully",user})
        }
        
        
        
    } catch (error) {
        return res.status(500).json({message:error.message})
        
    }
}

module.exports = { createUser,getSingleUser,getAllUser ,loginUser,loginAdmin,logoutAdmin,googlelogin}