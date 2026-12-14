const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    categoryName:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        required:true
    },
    image:{
        type:String,
    },
    public_id:{
        type:String,
    }
})
module.exports = mongoose.model('categories',categorySchema)