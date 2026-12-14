import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import './Signup.css'
import { GoogleLogin } from '@react-oauth/google'

const Signup = () => {


  const handleSignUp = async(response)=>{
    try {
      const res = await axios.post('http://localhost:3000/api/user/googlelogin',{credential:response.credential})
      console.log(response);
      console.log("ApiRes",res);
      navigate('/profile')

      
      
      
    } catch (error) {
      console.log(error);
      
      
    }
  }
  const navigate = useNavigate()
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      navigate('/profile')
    }
  }, [navigate])

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setErrorMessage('')

    try {
      const response = await axios.post(`${apiUrl}/api/user/register`, formData)
      setMessage(response.data.message || 'Account created successfully.')
      setFormData({ name: '', email: '', phone: '', password: '' })
      navigate('/login')
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-heading">
          <h1>BookNest</h1>
          <h2>Create Account</h2>
          <p>Join BookNest and find your next favorite book!</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="signup-name">Full Name</label>
            <input id="signup-name" type="text" name="name" placeholder="Enter your full name"
              value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="signup-email">Email Address</label>
            <input id="signup-email" type="email" name="email" placeholder="Enter your email"
              value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="signup-phone">Phone Number</label>
            <input id="signup-phone" type="tel" name="phone" placeholder="Enter your phone number"
              value={formData.phone} onChange={handleChange} pattern="[0-9]{10}"
              maxLength="10" required />
          </div>
          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input id="signup-password" type="password" name="password" placeholder="Enter your password"
              value={formData.password} onChange={handleChange} minLength="6" required />
          </div>
          {message && <p role="status">{message}</p>}
          {errorMessage && <p role="alert">{errorMessage}</p>}
          <button type="submit" className="signup-submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button><br/><br/>
          <GoogleLogin
          onSuccess={handleSignUp}
          onError={()=>{
            console.log('login failed')
          }}
          >

          </GoogleLogin>
        </form>
        <div className="signup-footer">
          Already have an account?<Link to="/login"> Login</Link>
        </div>
      </div>
    </div>
  )
}

export default Signup
