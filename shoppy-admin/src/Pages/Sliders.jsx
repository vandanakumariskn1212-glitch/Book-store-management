import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'
import './Slider.css'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const emptyForm = {
  title: '',
  subtitle: '',
  description: '',
  buttonText: 'Browse books',
  buttonLink: '/product',
  order: '0',
  isActive: true
}

const sortSliders = (items) => [...items].sort((first, second) => first.order - second.order)

const Sliders = () => {
  const [sliders, setSliders] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [image, setImage] = useState(null)
  const [editingId, setEditingId] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })
  const token = localStorage.getItem('token')

  useEffect(() => {
    let cancelled = false
    axios.get(`${apiUrl}/api/slider/get-all`, {
      headers: { Authorization: token }
    }).then((response) => {
      if (!cancelled) setSliders(response.data.sliders || [])
    }).catch((error) => {
      if (!cancelled) {
        setMessage({
          type: 'error',
          text: error.response?.data?.message || 'Slider banners could not be loaded.'
        })
      }
    }).finally(() => {
      if (!cancelled) setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [token])

  const closeForm = () => {
    setShowForm(false)
    setEditingId('')
    setForm(emptyForm)
    setImage(null)
  }

  const openAddForm = () => {
    setForm(emptyForm)
    setImage(null)
    setEditingId('')
    setMessage({ type: '', text: '' })
    setShowForm(true)
  }

  const openEditForm = (slider) => {
    setForm({
      title: slider.title || '',
      subtitle: slider.subtitle || '',
      description: slider.description || '',
      buttonText: slider.buttonText || 'Browse books',
      buttonLink: slider.buttonLink || '/product',
      order: String(slider.order ?? 0),
      isActive: slider.isActive
    })
    setImage(null)
    setEditingId(slider._id)
    setMessage({ type: '', text: '' })
    setShowForm(true)
  }

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!editingId && !image) {
      setMessage({ type: 'error', text: 'Choose a banner image before saving.' })
      return
    }

    const payload = new FormData()
    Object.entries(form).forEach(([key, value]) => payload.append(key, String(value)))
    if (image) payload.append('image', image)

    setSaving(true)
    setMessage({ type: '', text: '' })
    try {
      const request = editingId
        ? axios.put(`${apiUrl}/api/slider/update/${editingId}`, payload, {
          headers: { Authorization: token }
        })
        : axios.post(`${apiUrl}/api/slider/add`, payload, {
          headers: { Authorization: token }
        })
      const response = await request
      const savedSlider = response.data.slider
      setSliders((current) => sortSliders(editingId
        ? current.map((slider) => slider._id === editingId ? savedSlider : slider)
        : [...current, savedSlider]))
      setMessage({ type: 'success', text: response.data.message || 'Slider banner saved.' })
      closeForm()
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Slider banner could not be saved.'
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (slider) => {
    if (!window.confirm(`Delete "${slider.title}" slider banner?`)) return

    setDeletingId(slider._id)
    setMessage({ type: '', text: '' })
    try {
      const response = await axios.delete(`${apiUrl}/api/slider/delete/${slider._id}`, {
        headers: { Authorization: token }
      })
      setSliders((current) => current.filter((item) => item._id !== slider._id))
      setMessage({ type: 'success', text: response.data.message || 'Slider banner deleted.' })
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Slider banner could not be deleted.'
      })
    } finally {
      setDeletingId('')
    }
  }

  return (
    <DashboardLayout>
      <div className="slider-admin-page">
        <div className="slider-admin-header">
          <div>
            <h1>Homepage sliders</h1>
            <p>Add, edit, reorder, or hide banners shown on the website.</p>
          </div>
          <button type="button" className="slider-add-button" onClick={openAddForm}>
            + Add slider
          </button>
        </div>

        {message.text && (
          <p className={`slider-admin-message ${message.type}`}
            role={message.type === 'error' ? 'alert' : 'status'}>
            {message.text}
          </p>
        )}

        {loading ? <p className="slider-admin-empty">Loading slider banners...</p> : (
          <div className="slider-admin-grid">
            {sliders.map((slider) => (
              <article className="slider-admin-card" key={slider._id}>
                <img src={slider.image} alt="" />
                <div className="slider-admin-card-content">
                  <div className="slider-admin-card-heading">
                    <h2>{slider.title}</h2>
                    <span className={slider.isActive ? 'slider-status active' : 'slider-status'}>
                      {slider.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  {slider.subtitle && <p className="slider-subtitle">{slider.subtitle}</p>}
                  <p>{slider.description}</p>
                  <small>Order {slider.order} · Button: {slider.buttonText}</small>
                  <div className="slider-card-actions">
                    <button type="button" onClick={() => openEditForm(slider)}>Edit</button>
                    <button type="button" className="delete"
                      disabled={deletingId === slider._id}
                      onClick={() => handleDelete(slider)}>
                      {deletingId === slider._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {sliders.length === 0 && (
              <p className="slider-admin-empty">No sliders yet. Add a banner to show it on the homepage.</p>
            )}
          </div>
        )}
      </div>

      {showForm && (
        <div className="slider-form-overlay">
          <form className="slider-form" onSubmit={handleSubmit}>
            <div className="slider-form-header">
              <h2>{editingId ? 'Edit slider' : 'Add slider'}</h2>
              <button type="button" aria-label="Close" onClick={closeForm}>×</button>
            </div>
            <div className="slider-form-fields">
              <label>
                Title
                <input name="title" value={form.title} onChange={handleChange} required />
              </label>
              <label>
                Small heading
                <input name="subtitle" value={form.subtitle} onChange={handleChange} />
              </label>
              <label className="wide">
                Description
                <textarea name="description" value={form.description}
                  onChange={handleChange} rows="3" required />
              </label>
              <label>
                Button text
                <input name="buttonText" value={form.buttonText} onChange={handleChange} required />
              </label>
              <label>
                Button link
                <input name="buttonLink" value={form.buttonLink} onChange={handleChange}
                  placeholder="/product" required />
              </label>
              <label>
                Display order
                <input name="order" type="number" min="0" step="1"
                  value={form.order} onChange={handleChange} required />
              </label>
              <label className="slider-image-field">
                Banner image {editingId ? '(optional)' : ''}
                <input type="file" accept="image/*"
                  required={!editingId}
                  onChange={(event) => setImage(event.target.files?.[0] || null)} />
              </label>
              <label className="slider-active-toggle">
                <input name="isActive" type="checkbox" checked={form.isActive}
                  onChange={handleChange} />
                Show this banner on the website
              </label>
            </div>
            {message.type === 'error' && <p className="slider-admin-message error" role="alert">{message.text}</p>}
            <div className="slider-form-actions">
              <button type="button" className="cancel" onClick={closeForm}>Cancel</button>
              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add slider'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default Sliders
