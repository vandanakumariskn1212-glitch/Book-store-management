import { useState } from 'react'
import axios from 'axios'
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhone } from 'react-icons/fa'
import './CSS/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [notice, setNotice] = useState(null)
  const [loading, setLoading] = useState(false)
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setNotice(null)

    try {
      const response = await axios.post(`${apiUrl}/api/contact/send`, formData)
      setNotice({ type: 'success', text: response.data.message || 'Your message has been sent.' })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setNotice({
        type: 'error',
        text: error.response?.data?.message || 'We could not send your message. Please try again.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-banner">
        <p>WE ARE HERE TO HELP</p>
        <h1>Let&apos;s talk books.</h1>
        <span>Questions, feedback, or a recommendation? Send us a message.</span>
      </section>

      <div className="contact-layout">
        <aside className="contact-details">
          <p className="home-kicker">Get in touch</p>
          <h2>We&apos;d love to hear from you</h2>
          <p className="contact-intro">
            Our team is happy to help with your questions and make your BookNest experience better.
          </p>

          <a className="contact-detail" href="mailto:support@booknest.com">
            <span className="contact-detail-icon"><FaEnvelope /></span>
            <span><small>Email us</small><strong>support@booknest.com</strong></span>
          </a>
          <a className="contact-detail" href="tel:+919876543210">
            <span className="contact-detail-icon"><FaPhone /></span>
            <span><small>Call us</small><strong>+91 98765 43210</strong></span>
          </a>
          <div className="contact-detail">
            <span className="contact-detail-icon"><FaMapMarkerAlt /></span>
            <span><small>Find us</small><strong>India</strong></span>
          </div>
          <div className="contact-note">
            <span>Need a quick answer?</span>
            <p>Send us the details and we&apos;ll get back to you as soon as we can.</p>
          </div>
        </aside>

        <section className="contact-form-card">
          <div className="contact-form-heading">
            <h2>Send us a message</h2>
            <p>Fill in the form and we&apos;ll be in touch.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-fields-row">
              <label>
                Your name
                <input name="name" autoComplete="name" placeholder="e.g. Aanya Sharma"
                  value={formData.name} onChange={handleChange} required />
              </label>
              <label>
                Email address
                <input type="email" name="email" autoComplete="email" placeholder="you@example.com"
                  value={formData.email} onChange={handleChange} required />
              </label>
            </div>
            <label>
              Subject
              <input name="subject" placeholder="What can we help with?"
                value={formData.subject} onChange={handleChange} required />
            </label>
            <label>
              Your message
              <textarea name="message" rows="5" placeholder="Tell us a little more..."
                value={formData.message} onChange={handleChange} required />
            </label>
            {notice && (
              <p className={`contact-notice ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
                {notice.text}
              </p>
            )}
            <button className="contact-submit" type="submit" disabled={loading}>
              <span>{loading ? 'Sending...' : 'Send message'}</span>
              {!loading && <FaPaperPlane />}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Contact
