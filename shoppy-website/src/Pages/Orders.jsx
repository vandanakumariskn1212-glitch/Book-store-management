import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaBoxOpen } from 'react-icons/fa'

const Orders = () => {
  const [orders, setOrders] = useState([])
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

    axios.get(`${apiUrl}/api/order-history/my-orders`, {
      headers: { Authorization: token }
    }).then((response) => {
      setOrders(response.data.orders || [])
    }).catch((error) => {
      setErrorMessage(error.response?.data?.message || 'Your orders could not be loaded.')
    }).finally(() => {
      setLoading(false)
    })
  }, [apiUrl, navigate, token])

  return (
    <main className="store-page">
      <div className="store-page-heading">
        <div>
          <p className="home-kicker">Your BookNest account</p>
          <h1>My orders</h1>
          <p>Keep track of your recent purchases.</p>
        </div>
        <Link className="text-link" to="/">Back to books <span>→</span></Link>
      </div>

      {errorMessage && <p className="store-error" role="alert">{errorMessage}</p>}
      {loading ? <p className="books-loading">Loading your orders...</p> : orders.length === 0 ? (
        <section className="store-panel empty-state">
          <span className="empty-icon"><FaBoxOpen /></span>
          <h2>No orders yet</h2>
          <p>When you place an order, its details will appear here.</p>
          <Link className="store-button" to="/">Browse books</Link>
        </section>
      ) : (
        <section className="order-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-top">
                <div>
                  <span className="order-label">Order</span>
                  <h2>#{order._id.slice(-8).toUpperCase()}</h2>
                </div>
                <span className={`order-status ${(order.status || 'pending').toLowerCase()}`}>
                  {order.status || 'Pending'}
                </span>
              </div>
              <div className="order-card-details">
                <div>
                  <span>Book</span>
                  <strong>{order.product?.productName || 'Order received'}</strong>
                </div>
                <div>
                  <span>Placed on</span>
                  <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>{order.amount ? `₹${Number(order.amount).toLocaleString('en-IN')}` : 'Amount unavailable'}</strong>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default Orders
