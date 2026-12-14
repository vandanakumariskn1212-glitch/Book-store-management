const express = require('express')
const {createProduct,updateProduct,deleteProduct,getAllProducts} = require('../controller/productController')
const router = express.Router()
const upload = require('../middleware/upload')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const auth = require('../middleware/auth')



router.post('/add',auth,OnlyAdmin,upload.array('productImage',5),createProduct)
router.put('/update/:id',auth,OnlyAdmin,upload.array('productImage',5),updateProduct)
router.delete('/delete/:id',auth,OnlyAdmin,deleteProduct)
router.get('/get-all',getAllProducts)

module.exports = router