const express = require('express')
const { sendMessage, getMessages } = require('../controller/contactController')
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')

const router = express.Router()

router.post('/send', sendMessage)
router.get('/get-all', auth, OnlyAdmin, getMessages)

module.exports = router