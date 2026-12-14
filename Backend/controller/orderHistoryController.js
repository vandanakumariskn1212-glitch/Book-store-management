const Orders = require('../model/orderModel')
const Users = require('../model/userModel')

const getMyOrders = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id).select('email')
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' })
        }

        const orders = await Orders.find({ email: user.email })
            .populate('product', 'productName productImage productPrice')
            .sort({ createdAt: -1 })

        res.status(200).json({ success: true, orders })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Orders could not be loaded' })
    }
}

module.exports = { getMyOrders }
