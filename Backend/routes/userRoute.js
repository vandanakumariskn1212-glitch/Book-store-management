const express = require('express')
const {createUser, getSingleUser, getAllUser, loginUser, loginAdmin,logoutAdmin,googlelogin} = require('../controller/userController')
const auth = require('../middleware/auth')
const router = express.Router()

router.post('/register',createUser)
router.post('/googlelogin',googlelogin)
router.post('/login',loginUser)
router.post('/admin-login',loginAdmin)
router.get('/get-single',auth,getSingleUser)
router.get('/get-all',auth,getAllUser)


router.get('/logout',auth,logoutAdmin)


module.exports = router 