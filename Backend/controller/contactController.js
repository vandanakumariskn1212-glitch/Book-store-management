const Contact = require('../model/contactModel')

const sendMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ success: false, message: 'Please fill all fields' })
        }

        await Contact.create({ name, email, subject, message })
        res.status(201).json({ success: true, message: 'Message sent successfully' })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Message could not be sent' })
    }
}

const getMessages = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 })
        res.status(200).json({ success: true, contacts })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Messages could not be loaded' })
    }
}

module.exports = { sendMessage, getMessages }