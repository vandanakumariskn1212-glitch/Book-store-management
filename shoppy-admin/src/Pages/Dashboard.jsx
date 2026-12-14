import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Dashboard = () => {
  const [counts, setCounts] = useState({ products: 0, categories: 0, users: 0 })
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const headers = { Authorization: localStorage.getItem('token') }
    Promise.all([
      axios.get(`${apiUrl}/api/product/get-all`),
      axios.get(`${apiUrl}/api/category/get-all`, { headers }),
      axios.get(`${apiUrl}/api/user/get-all`, { headers })
    ]).then(([products, categories, users]) => {
      setCounts({
        products: products.data.products?.length || 0,
        categories: categories.data.category?.length || 0,
        users: users.data.data?.length || 0
      })
    }).catch((error) => {
      setErrorMessage(error.response?.data?.message || 'Dashboard data could not be loaded.')
    })
  }, [])

  return (
    <DashboardLayout>
      <h1>Store overview</h1>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <div className="dashboard-stats">
        <div className="dashboard-stat"><h2>Products</h2><p>{counts.products}</p></div>
        <div className="dashboard-stat"><h2>Categories</h2><p>{counts.categories}</p></div>
        <div className="dashboard-stat"><h2>Users</h2><p>{counts.users}</p></div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard