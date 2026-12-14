const jwt = require('jsonwebtoken')
const Users = require('../model/userModel')
const auth = async(req,res,next)=>{
    try {
        const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({message:"Token missing"});
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        
        req.user = decoded;
        next();
        
        

    } catch (error) {
        console.log("AUTH ERROR:",error.message);
        res.status(401).json({message:"Unauthorized"});
    }
}

module.exports = auth;