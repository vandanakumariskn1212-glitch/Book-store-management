const express = require('express')
const { createCategory,updateCategory,deleteCategory,getAllCategory } = require('../controller/categoryController')
const router = express.Router()
const auth = require('../middleware/auth')
const upload = require('../middleware/upload')
const OnlyAdmin = require('../middleware/OnlyAdmin')

router.post('/add',auth,OnlyAdmin,upload.single('image'),createCategory)
router.put('/update/:id',auth,OnlyAdmin,upload.single('image'),updateCategory)
router.delete('/delete/:id',auth,OnlyAdmin,deleteCategory)
router.get('/get-all',auth,getAllCategory)
module.exports = router