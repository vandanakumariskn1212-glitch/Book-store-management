import { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'
import './Category.css'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Category = () => {
  const [categories, setCategories] = useState([])
  const [categoryName, setCategoryName] = useState('')
  const [image, setImage] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/category/get-all`, {
        headers: { Authorization: localStorage.getItem('token') }
      })
      setCategories(response.data.category || [])
    } catch (error) {
      setMessage(error.response?.data?.message || 'Categories could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadCategories = async () => {
      await fetchCategories()
    }
    loadCategories()
  }, [])

  const closeModal = () => {
    setShowModal(false)
    setEditingCategory(null)
    setCategoryName('')
    setImage(null)
  }

  const openEdit = (category) => {
    setEditingCategory(category)
    setCategoryName(category.categoryName)
    setImage(null)
    setShowModal(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!image && !editingCategory) {
      setMessage('Please choose a category image.')
      return
    }

    const formData = new FormData()
    formData.append('categoryName', categoryName)
    formData.append('image', image)
    setSaving(true)
    setMessage('')

    try {
      const request = editingCategory
        ? axios.put(`${apiUrl}/api/category/update/${editingCategory._id}`, formData, {
          headers: { Authorization: localStorage.getItem('token') }
        })
        : axios.post(`${apiUrl}/api/category/add`, formData, {
          headers: { Authorization: localStorage.getItem('token') }
        })
      const response = await request
      await fetchCategories()
      closeModal()
      setMessage(response.data.message || 'Category added.')
    } catch (error) {
      setMessage(error.response?.data?.message || 'Category could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete "${category.categoryName}"?`)) return

    try {
      const response = await axios.delete(`${apiUrl}/api/category/delete/${category._id}`, {
        headers: { Authorization: localStorage.getItem('token') }
      })
      setCategories((current) => current.filter((item) => item._id !== category._id))
      setMessage(response.data.message || 'Category deleted.')
    } catch (error) {
      setMessage(error.response?.data?.message || 'Category could not be deleted.')
    }
  }

  return (
    <DashboardLayout>
      <div className="category-container">
        <div className="category-header">
          <h2>All Categories</h2>
          <button className="add-category-btn" onClick={() => setShowModal(true)}>
            + Add Category
          </button>
        </div>
        {message && <p role="status">{message}</p>}
        {loading ? <p>Loading categories...</p> : (
          <table className="category-table">
            <thead>
              <tr><th>Sr. No.</th><th>Category Name</th><th>Category Image</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {categories.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.categoryName}</td>
                  <td>{item.image ? <img src={item.image} width="80" height="80" alt={item.categoryName} /> : 'No image'}</td>
                  <td className="admin-actions">
                    <button className="admin-edit-btn" onClick={() => openEdit(item)}>Edit</button>
                    <button className="admin-delete-btn" onClick={() => handleDelete(item)}>Delete</button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && <tr><td colSpan="4">No categories found.</td></tr>}
            </tbody>
          </table>
        )}
      </div>
      {showModal && (
        <div className="category-modal-overlay">
          <form className="category-modal" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h3>{editingCategory ? 'Update Category' : 'Add Category'}</h3>
              <button type="button" className="close-btn" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <label htmlFor="category-name">Category Name</label>
              <input id="category-name" value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)} required />
            </div>
            <div className="modal-body">
              <label htmlFor="category-image">Category Image</label>
              {editingCategory?.image && <img className="admin-category-image" src={editingCategory.image} alt={editingCategory.categoryName} />}
              <input id="category-image" type="file" accept="image/*" required={!editingCategory}
                onChange={(event) => setImage(event.target.files[0] || null)} />
            </div>
            <div className="modal-footer">
              <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
              <button type="submit" className="save-category-btn" disabled={saving}>
                {saving ? 'Saving...' : editingCategory ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default Category
