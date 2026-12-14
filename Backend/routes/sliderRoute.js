const express = require('express')
const {
    getAllSliders,
    getActiveSliders,
    createSlider,
    updateSlider,
    deleteSlider
} = require('../controller/sliderController')
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const upload = require('../middleware/upload')

const router = express.Router()

router.get('/active', getActiveSliders)
router.get('/get-all', auth, OnlyAdmin, getAllSliders)
router.post('/add', auth, OnlyAdmin, upload.single('image'), createSlider)
router.put('/update/:id', auth, OnlyAdmin, upload.single('image'), updateSlider)
router.delete('/delete/:id', auth, OnlyAdmin, deleteSlider)

module.exports = router