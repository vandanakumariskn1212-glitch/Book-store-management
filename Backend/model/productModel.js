const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
    },
    productDescription: {
        type: String,
    },
    productPrice: {
        type: Number,
    },
    productImage: [
        {
            image:String,
            public_id:String
        }
    ],
    productCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "categories",
        required:true
    }
})

module.exports = mongoose.model('Products',productSchema)