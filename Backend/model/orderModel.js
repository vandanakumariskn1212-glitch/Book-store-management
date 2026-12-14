const mongoose = require('mongoose')
const orderSchema = new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Products"

    },
    amount:Number,
    quantity:{
        type:Number,
        default:1
    },
    razorpayOrderId:String,
    paymentId:String,
    name:String,
    email:String,
    phone:String,
    address:String,
    status:{
        type:String,
        default:"pending"
    },
},{timestamps:true})
module.exports=mongoose.model('Orders',orderSchema)