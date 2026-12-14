import { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Contacts = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    axios.get(`${apiUrl}/api/contact/get-all`, {
      headers: { Authorization: localStorage.getItem('token') }
    }).then((response) => {
      setContacts(response.data.contacts || [])
    }).catch((error) => {
      setErrorMessage(error.response?.data?.message || 'Messages could not be loaded.')
    }).finally(() => {
      setLoading(false)
    })
  }, [])

  return (
    <DashboardLayout>
      <h1>Contact messages</h1>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {loading ? <p>Loading messages...</p> : (
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th></tr></thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.subject}</td>
                <td>{contact.message}</td>
                <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {contacts.length === 0 && <tr><td colSpan="5">No messages found.</td></tr>}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  )
}

export default Contacts
