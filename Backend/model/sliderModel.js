const mongoose = require('mongoose')

const sliderSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true,
        default: ''
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    buttonText: {
        type: String,
        required: true,
        trim: true,
        default: 'Browse books'
    },
    buttonLink: {
        type: String,
        required: true,
        trim: true,
        default: '/product'
    },
    image: {
        type: String,
        required: true
    },
    public_id: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Slider', sliderSchema)