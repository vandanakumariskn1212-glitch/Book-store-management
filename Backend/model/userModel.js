const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:String,
    gender:String,
    pincode:String,
    phone:String,
    image:String,
    Public_id:String,
    role: {
        type:String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    sessionId:String,
    googleId:String,
})

module.exports = mongoose.model('users', userSchema)