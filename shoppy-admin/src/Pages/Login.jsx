import { useState } from 'react'
import axios from 'axios'
import './Login.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }


  const handleLogin = async()=>{
    try {
      const res = await axios.post(`${apiUrl}/api/user/googlelogin`,{credential:response})
      console.log(res);
      
      
    } catch (error) {
      console.log(error);
      
      
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setErrorMessage('')

    try {
      const response = await axios.post(`${apiUrl}/api/user/admin-login`, formData)
      localStorage.setItem('token', response.data.token)
      navigate('/dashboard')
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p>Login to your account</p>
        <div className="form-group">
          <label htmlFor="admin-email">Email Address</label>
          <input id="admin-email" type="email" name="email" placeholder="Enter your email"
            value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" name="password" placeholder="Enter your password"
            value={formData.password} onChange={handleChange} required />
        </div>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}

export default Login
