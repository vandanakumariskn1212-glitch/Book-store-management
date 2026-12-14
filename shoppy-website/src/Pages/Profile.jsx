
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './CSS/Profile.css'

const Profile = () => {
  const [user, setUser] = useState({})
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const token = sessionStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }

    axios.get(`${apiUrl}/api/user/get-single`, {
      headers: { Authorization: token }
    }).then((response) => {
      setUser(response.data.user)
    }).catch((error) => {
      setErrorMessage(error.response?.data?.message || 'Profile could not be loaded.')
    }).finally(() => {
      setLoading(false)
    })
  }, [apiUrl, navigate, token])

  const handleLogout = () => {
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-heading">
          <h1>My Profile</h1>
          <p>Manage your personal information</p>
        </div>
        {loading ? (
          <div className="profile-loading">Loading Profile...</div>
        ) : errorMessage ? (
          <div className="profile-error" role="alert">{errorMessage}</div>
        ) : (
          <div className="profile-card">
            <div className="profile-top">
              <div className="profile-image">
                {user.image ? <img src={user.image} alt="Profile" /> : (
                  <span>{user.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                )}
              </div>
              <div className="profile-user-info">
                <h2>{user.name || 'User'}</h2>
                <p>{user.email}</p>
                <span className="profile-role">{user.role || 'user'}</span>
              </div>
            </div>
            <div className="profile-divider"></div>
            <div className="profile-details-heading"><h3>Personal Information</h3></div>
            <div className="profile-details">
              <div className="profile-field"><label>Full Name</label><p>{user.name || 'Not Available'}</p></div>
              <div className="profile-field"><label>Email Address</label><p>{user.email || 'Not Available'}</p></div>
              <div className="profile-field"><label>Phone Number</label><p>{user.phone || 'Not Available'}</p></div>
              <div className="profile-field"><label>Gender</label><p>{user.gender || 'Not Available'}</p></div>
              <div className="profile-field"><label>Pin Code</label><p>{user.pincode || 'Not Available'}</p></div>
              <div className="profile-field"><label>Account Role</label><p>{user.role || 'user'}</p></div>
            </div>
            <div className="profile-actions">
              <button onClick={handleLogout}>Logout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile
