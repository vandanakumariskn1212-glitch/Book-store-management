import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { toast } from 'react-toastify'
import axios from 'axios'
import './Login.css'
import { GoogleLogin } from '@react-oauth/google'

const Login = () => {

  const handlelogin = async(response)=>{
    try {
      const res = await axios.post('http://localhost:3000/api/user/googlelogin',{credential:response.credential})
      console.log(response);
      console.log("api res ",res);
      toast.success('Google login successfully')
      navigate('/profile')
      
            
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Google login failed')
      
      
    }
  }




  const navigate = useNavigate()
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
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
    setErrorMessage('')

    try {
      const response = await axios.post(`${apiUrl}/api/user/login`, formData)
      sessionStorage.setItem('token', response.data.token)
      toast.success('Login successful ')
      navigate('/profile')
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Login failed. Please try again.')
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
    <div className="login-container">
      <div className="login-card">
        <div className="login-heading">
          <h1>BookNest</h1>
          <h2>Welcome Back!</h2>
          <p>Please login to your account</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label htmlFor="login-email">Email Address</label>
            <input id="login-email" type="email" name="email" placeholder="Enter your email"
              value={formData.email} onChange={handleChange} required />
          </div>
          <div className="login-form-group">
            <label htmlFor="login-password">Password</label>
            <div className="password-wrapper">
              <input id="login-password" type={showPassword ? 'text' : 'password'}
                name="password" placeholder="Enter your password" value={formData.password}
                onChange={handleChange} required minLength="6" />
              <button type="button" className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          {errorMessage && <p role="alert">{errorMessage}</p>}
          <button type="submit" className="login-submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button><br/><br/>
         <GoogleLogin
      onSuccess={handlelogin}
      onError={()=>{
        console.log("login faild");
        
      }}
      />
        </form>

        <div className="login-footer">
          Don&apos;t have an account?<Link to="/signup"> Sign Up</Link>

        </div>
      </div>
    </div>

 

    </>
  )
}

export default Login
