const Orders = require('../model/orderModel')
const Razorpay = require('razorpay')
const crypto = require('crypto')
const Products = require('../model/productModel')

const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
})

const createorder = async(req,res)=>{
    try {
            const { productId, name, email, phone, address, quantity = 1 } = req.body
        const product = await Products.findById(productId)
            if (!product) {
                return res.status(404).json({ message: 'Product not found' })
            }

            const orderQuantity = Number(quantity)
            if (!Number.isInteger(orderQuantity) || orderQuantity < 1) {
                return res.status(400).json({ message: 'Quantity must be at least 1' })
            }

            const amount = Number(product.productPrice) * orderQuantity
            if (!Number.isFinite(amount) || amount <= 0) {
                return res.status(400).json({ message: 'Invalid product price' })
            }

        const order = await razorpay.orders.create({
                amount: Math.round(amount * 100),
            currency: 'INR',
        })

        await Orders.create({
                product: productId,
                amount,
                razorpayOrderId: order.id,
            name,
            email,
            phone,
                address,
                quantity: orderQuantity
        })
            return res.status(201).json({ order, key: process.env.RAZORPAY_KEY_ID })
        
    } catch (error) {
            console.error('Could not create Razorpay order:', error)
            return res.status(500).json({ message: error.error?.description || error.message || 'Could not create payment order' })
    }
}

const verifyPayment = async(req,res)=>{
    try {
        const {razorpay_order_id,razorpay_payment_id,razorpay_signature} = req.body
     const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest('hex')

     if (expectedSignature !== razorpay_signature) {
         return res.status(400).json({ message: "Invalid signature" })
    }
        await Orders.findOneAndUpdate(
            {razorpayOrderId: razorpay_order_id},
            {
                paymentId:razorpay_payment_id,
                status:"paid"
            },
            {new:true}
        )
        return res.status(200).json({message:"Payment sucessfully"})
        
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports= {createorder,verifyPayment}
