const Products = require('../model/productModel')
const cloudinary = require('../config/cloudinary')

const createProduct = async (req, res) => {
    try {
        const { productName, productDescription, productPrice, productCategory } = req.body

        if (!req.files || req.files.length === 0 || req.files.length > 5) {
            return res.status(400).json({ message: "Please upload at least one image and maximum 5 images" })
        }

        const productImage = await Promise.all(
            req.files.map(async (file) => {
                const result = await cloudinary.uploader.upload(file.path, {
                    folder: "products"
                })
                return {
                    image: result.secure_url,
                    public_id: result.public_id
                }
            })
        )

        const product = await Products.create({
            productName,
            productDescription,
            productPrice,
            productImage,
            productCategory
        })

        res.status(201).json({ message: "Product created successfully", success: true, product })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error", error: error.message })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { productName, productDescription, productPrice, productCategory } = req.body
        const product = await Products.findById(req.params.id)

        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }

        product.productName = productName
        product.productDescription = productDescription
        product.productPrice = productPrice
        product.productCategory = productCategory

        if (req.files && req.files.length > 0) {
            if (req.files.length > 5) {
                return res.status(400).json({ message: "Maximum 5 images allowed" })
            }

            const productImage = await Promise.all(
                req.files.map(async (file) => {
                    const result = await cloudinary.uploader.upload(file.path, {
                        folder: "products"
                    })
                    return {
                        image: result.secure_url,
                        public_id: result.public_id
                    }
                })
            )
            const oldImages = product.productImage
            product.productImage = productImage
            await product.save()

            try {
                await Promise.all(oldImages.map((item) =>
                    item.public_id ? cloudinary.uploader.destroy(item.public_id) : Promise.resolve()
                ))
            } catch (error) {
                console.error("Product image cleanup failed:", error.message)
                return res.status(200).json({
                    message: "Product updated, but old images could not be removed.",
                    success: true,
                    product
                })
            }
        } else {
            await product.save()
        }

        res.status(200).json({ message: "Product updated successfully", success: true, product })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error", error: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Products.findByIdAndDelete(req.params.id)
        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }

        try {
            await Promise.all(product.productImage.map((item) =>
                item.public_id ? cloudinary.uploader.destroy(item.public_id) : Promise.resolve()
            ))
        } catch (error) {
            console.error("Product image cleanup failed:", error.message)
            return res.status(200).json({
                message: "Product deleted, but its images could not be removed.",
                success: true
            })
        }

        res.status(200).json({ message: "Product deleted successfully", success: true })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error", error: error.message })
    }
}

const getAllProducts = async (req, res) => {
    try {
        const products = await Products.find().populate('productCategory')
        res.status(200).json({ message: "Products found", success: true, products })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error", error: error.message })
    }
}

module.exports = { createProduct, updateProduct, deleteProduct, getAllProducts}