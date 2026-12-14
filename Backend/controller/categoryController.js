const cloudinary = require('../config/cloudinary')
const Category = require('../model/categoryModel')
const Products = require('../model/productModel')

const createCategory = async(req,res)=>{
    try {
        const {categoryName} = req.body
        const image = req.file.path
        const result = await cloudinary.uploader.upload(image,
        {
            folder:"category"
        })
        let slug = req.body.categoryName.toLowerCase().replaceAll(' ','-')
        await Category.create({
            categoryName,
            image:result.secure_url,
            public_id:result.public_id,
            slug:slug
        })
        res.status(201).json({message:"Category Created Successfuly",success:true})
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"Server Error",error})
    }
}

const getAllCategory = async(req,res)=>{
    try {
        const category = await Category.find()
        res.status(200).json({message:"Category Fetched Successfuly",success:true,category})
    } catch (error) {
        res.status(500).json({message:"Server Error",error:error.message})
    }
}

const updateCategory = async(req,res)=>{
    try {
        const {categoryName} = req.body
        const category = await Category.findById(req.params.id)
        if (!category) {
            return res.status(404).json({message:"Category not found"})
        }

        category.categoryName = categoryName
        category.slug = categoryName.toLowerCase().trim().replace(/\s+/g,'-')
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {folder:"category"})
            const oldPublicId = category.public_id
            category.image = result.secure_url
            category.public_id = result.public_id
            await category.save()

            if (oldPublicId) {
                try {
                    await cloudinary.uploader.destroy(oldPublicId)
                } catch (error) {
                    console.error("Category image cleanup failed:", error.message)
                    return res.status(200).json({
                        message:"Category updated, but old image could not be removed.",
                        success:true
                    })
                }
            }
        } else {
            await category.save()
        }

        res.status(200).json({message:"Category updated successfully",success:true,category})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server Error",error:error.message})
    }
}

const deleteCategory = async(req,res)=>{
    try {
        const category = await Category.findById(req.params.id)
        if (!category) {
            return res.status(404).json({message:"Category not found"})
        }

        const productCount = await Products.countDocuments({productCategory:category._id})
        if (productCount > 0) {
            return res.status(409).json({
                message:"This category is used by products. Move or delete those products first."
            })
        }

        await category.deleteOne()
        if (category.public_id) {
            try {
                await cloudinary.uploader.destroy(category.public_id)
            } catch (error) {
                console.error("Category image cleanup failed:", error.message)
                return res.status(200).json({
                    message:"Category deleted, but its image could not be removed.",
                    success:true
                })
            }
        }

        res.status(200).json({message:"Category deleted successfully",success:true})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server Error",error:error.message})
    }
}



module.exports = {createCategory,updateCategory,deleteCategory,getAllCategory}