const express = require('express')
const { getMyOrders } = require('../controller/orderHistoryController')
const auth = require('../middleware/auth')

const router = express.Router()

router.get('/my-orders', auth, getMyOrders)

module.exports = router
