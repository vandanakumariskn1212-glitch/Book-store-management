import { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    axios.get(`${apiUrl}/api/user/get-all`, {
      headers: { Authorization: localStorage.getItem('token') }
    }).then((response) => {
      setUsers(response.data.data || [])
    }).catch((error) => {
      setErrorMessage(error.response?.data?.message || 'Users could not be loaded.')
    }).finally(() => {
      setLoading(false)
    })
  }, [])

  return (
    <DashboardLayout>
      <h1>Users</h1>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {loading ? <p>Loading users...</p> : (
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name || '—'}</td>
                <td>{user.email}</td>
                <td>{user.phone || '—'}</td>
                <td>{user.role}</td>
              </tr>
            ))}
            {users.length === 0 && <tr><td colSpan="4">No users found.</td></tr>}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  )
}

export default Users
