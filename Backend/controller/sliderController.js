const Slider = require('../model/sliderModel')
const cloudinary = require('../config/cloudinary')

const getFields = (body) => ({
    title: String(body.title || '').trim(),
    subtitle: String(body.subtitle || '').trim(),
    description: String(body.description || '').trim(),
    buttonText: String(body.buttonText || '').trim(),
    buttonLink: String(body.buttonLink || '').trim(),
    order: body.order === '' || body.order === undefined ? 0 : Number(body.order),
    isActive: body.isActive !== 'false' && body.isActive !== false
})

const validateFields = (fields) => {
    if (!fields.title || !fields.description || !fields.buttonText || !fields.buttonLink) {
        return 'Title, description, button text, and button link are required.'
    }
    if (!/^\/(?!\/)/.test(fields.buttonLink) && !/^https?:\/\/\S+$/i.test(fields.buttonLink)) {
        return 'Button link must be a site path or an http(s) URL.'
    }
    if (!Number.isInteger(fields.order) || fields.order < 0) {
        return 'Order must be a non-negative whole number.'
    }
    return ''
}

const getAllSliders = async (req, res) => {
    try {
        const sliders = await Slider.find().sort({ order: 1, createdAt: -1 })
        return res.status(200).json({ success: true, sliders })
    } catch (error) {
        console.error('Could not load slider banners:', error)
        return res.status(500).json({ message: 'Slider banners could not be loaded.' })
    }
}

const getActiveSliders = async (req, res) => {
    try {
        const sliders = await Slider.find({ isActive: true }).sort({ order: 1, createdAt: -1 })
        return res.status(200).json({ success: true, sliders })
    } catch (error) {
        console.error('Could not load active slider banners:', error)
        return res.status(500).json({ message: 'Slider banners could not be loaded.' })
    }
}

const createSlider = async (req, res) => {
    let uploadedImage
    try {
        const fields = getFields(req.body)
        const validationMessage = validateFields(fields)
        if (validationMessage) {
            return res.status(400).json({ message: validationMessage })
        }
        if (!req.file) {
            return res.status(400).json({ message: 'A banner image is required.' })
        }

        uploadedImage = await cloudinary.uploader.upload(req.file.path, { folder: 'sliders' })
        const slider = await Slider.create({
            ...fields,
            image: uploadedImage.secure_url,
            public_id: uploadedImage.public_id
        })
        return res.status(201).json({ success: true, message: 'Slider banner added.', slider })
    } catch (error) {
        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id).catch((cleanupError) => {
                console.error('Could not clean up uploaded slider image:', cleanupError)
            })
        }
        console.error('Could not create slider banner:', error)
        return res.status(500).json({ message: error.message || 'Slider banner could not be added.' })
    }
}

const updateSlider = async (req, res) => {
    let uploadedImage
    try {
        const slider = await Slider.findById(req.params.id)
        if (!slider) {
            return res.status(404).json({ message: 'Slider banner not found.' })
        }

        const fields = getFields(req.body)
        const validationMessage = validateFields(fields)
        if (validationMessage) {
            return res.status(400).json({ message: validationMessage })
        }

        const previousImageId = slider.public_id
        if (req.file) {
            uploadedImage = await cloudinary.uploader.upload(req.file.path, { folder: 'sliders' })
            slider.image = uploadedImage.secure_url
            slider.public_id = uploadedImage.public_id
        }

        Object.assign(slider, fields)
        await slider.save()

        if (uploadedImage && previousImageId) {
            await cloudinary.uploader.destroy(previousImageId).catch((cleanupError) => {
                console.error('Could not remove replaced slider image:', cleanupError)
            })
        }
        return res.status(200).json({ success: true, message: 'Slider banner updated.', slider })
    } catch (error) {
        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id).catch((cleanupError) => {
                console.error('Could not clean up uploaded slider image:', cleanupError)
            })
        }
        console.error('Could not update slider banner:', error)
        return res.status(500).json({ message: error.message || 'Slider banner could not be updated.' })
    }
}

const deleteSlider = async (req, res) => {
    try {
        const slider = await Slider.findById(req.params.id)
        if (!slider) {
            return res.status(404).json({ message: 'Slider banner not found.' })
        }

        if (slider.public_id) {
            await cloudinary.uploader.destroy(slider.public_id)
        }
        await slider.deleteOne()
        return res.status(200).json({ success: true, message: 'Slider banner deleted.' })
    } catch (error) {
        console.error('Could not delete slider banner:', error)
        return res.status(500).json({ message: error.message || 'Slider banner could not be deleted.' })
    }
}

module.exports = { getAllSliders, getActiveSliders, createSlider, updateSlider, deleteSlider }