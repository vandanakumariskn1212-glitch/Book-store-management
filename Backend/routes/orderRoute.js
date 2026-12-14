const express = require('express')
const { createorder,verifyPayment} = require('../controller/orderController')
const router = express.Router()

router.post('/create',createorder)
router.post('/verify',verifyPayment)

module.exports = router