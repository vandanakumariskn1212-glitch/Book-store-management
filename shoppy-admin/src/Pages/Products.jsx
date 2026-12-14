import { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './Products.css'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const headers = () => ({ Authorization: localStorage.getItem('token') })

const emptyProduct = {
  productName: '',
  productDescription: '',
  productPrice: '',
  category: ''
}

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [product, setProduct] = useState(emptyProduct)
  const [images, setImages] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const fetchData = async () => {
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        axios.get(`${apiUrl}/api/product/get-all`),
        axios.get(`${apiUrl}/api/category/get-all`, { headers: headers() })
      ])
      setProducts(productResponse.data.products || [])
      setCategories(categoryResponse.data.category || [])
    } catch (error) {
      setMessage(error.response?.data?.message || 'Products could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadProducts = async () => {
      await fetchData()
    }
    loadProducts()
  }, [])

  const closeModal = () => {
    setShowModal(false)
    setEditingProduct(null)
    setProduct(emptyProduct)
    setImages([])
  }

  const openEdit = (item) => {
    setEditingProduct(item)
    setProduct({
      productName: item.productName || '',
      productDescription: item.productDescription || '',
      productPrice: item.productPrice ?? '',
      category: item.productCategory?._id || ''
    })
    setImages([])
    setShowModal(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!editingProduct && images.length === 0) {
      setMessage('Please choose at least one product image.')
      return
    }

    const formData = new FormData()
    formData.append('productName', product.productName)
    formData.append('productDescription', product.productDescription)
    formData.append('productPrice', product.productPrice)
    formData.append('productCategory', product.category)
    images.forEach((image) => formData.append('productImage', image))

    setSaving(true)
    setMessage('')
    try {
      const response = editingProduct
        ? await axios.put(`${apiUrl}/api/product/update/${editingProduct._id}`, formData, {
          headers: headers()
        })
        : await axios.post(`${apiUrl}/api/product/add`, formData, { headers: headers() })
      setMessage(response.data.message || 'Product saved.')
      closeModal()
      await fetchData()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Product could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.productName}"?`)) return

    try {
      const response = await axios.delete(`${apiUrl}/api/product/delete/${item._id}`, {
        headers: headers()
      })
      setProducts((current) => current.filter((productItem) => productItem._id !== item._id))
      setMessage(response.data.message || 'Product deleted.')
    } catch (error) {
      setMessage(error.response?.data?.message || 'Product could not be deleted.')
    }
  }

  return (
    <DashboardLayout>
      <div className="products-page">
        <div className="products-header">
          <h2>All Products</h2>
          <button className="add-product-btn" onClick={() => {
            setEditingProduct(null)
            setProduct(emptyProduct)
            setImages([])
            setShowModal(true)
          }}>
            + Add Product
          </button>
        </div>

        {message && <p role="status">{message}</p>}
        {loading ? <p>Loading products...</p> : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th><th>Name</th><th>Description</th><th>Price</th><th>Category</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item._id}>
                  <td>{item.productImage?.[0]?.image
                    ? <img className="admin-product-image" src={item.productImage[0].image} alt={item.productName} />
                    : 'No image'}</td>
                  <td>{item.productName}</td>
                  <td>{item.productDescription}</td>
                  <td>₹{item.productPrice}</td>
                  <td>{item.productCategory?.categoryName || 'No category'}</td>
                  <td className="admin-actions">
                    <button className="admin-edit-btn" onClick={() => openEdit(item)}>Edit</button>
                    <button className="admin-delete-btn" onClick={() => handleDelete(item)}>Delete</button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && <tr><td colSpan="6">No products found.</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="modal-header">
              <h2>{editingProduct ? 'Update Product' : 'Add Product'}</h2>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input name="productName" value={product.productName}
                  onChange={(event) => setProduct({ ...product, productName: event.target.value })} required />
              </div>
              <div className="form-group">
                <label>Product Description</label>
                <textarea name="productDescription" value={product.productDescription}
                  onChange={(event) => setProduct({ ...product, productDescription: event.target.value })} required />
              </div>
              <div className="form-group">
                <label>Product Price</label>
                <input type="number" min="0" name="productPrice" value={product.productPrice}
                  onChange={(event) => setProduct({ ...product, productPrice: event.target.value })} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={product.category}
                  onChange={(event) => setProduct({ ...product, category: event.target.value })} required>
                  <option value="">Select Category</option>
                  {categories.map((item) => (
                    <option key={item._id} value={item._id}>{item.categoryName}</option>
                  ))}
                </select>
                {!categories.length && <p>No categories available. <Link to="/category">Add a category first.</Link></p>}
              </div>
              <div className="form-group">
                <label>Product Images {editingProduct && '(optional)'}</label>
                {editingProduct?.productImage?.length > 0 && (
                  <div className="image-preview">
                    {editingProduct.productImage.map((item) => (
                      <img key={item.public_id || item.image} src={item.image} alt={editingProduct.productName} />
                    ))}
                  </div>
                )}
                <input type="file" accept="image/*" multiple
                  required={!editingProduct} onChange={(event) => setImages(Array.from(event.target.files || []))} />
                {images.length > 0 && <p>{images.length} new image(s) selected</p>}
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
                <button type="submit" className="submit-btn" disabled={saving}>
                  {saving ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default Products
