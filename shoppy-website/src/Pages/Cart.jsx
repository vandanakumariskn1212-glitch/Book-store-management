import { Link } from 'react-router-dom'
import { FaBookOpen, FaTrash } from 'react-icons/fa'
import { useStore } from '../Components/useStore'

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString('en-IN')}`

const Cart = () => {
  const { cart, cartCount, removeFromCart, updateQuantity } = useStore()
  const subtotal = cart.reduce((total, item) => {
    return total + Number(item.productPrice || 0) * item.quantity
  }, 0)

  return (
    <main className="store-page">
      <div className="store-page-heading">
        <div>
          <p className="home-kicker">Your book bag</p>
          <h1>Shopping cart</h1>
          <p>{cartCount} {cartCount === 1 ? 'book' : 'books'} in your cart</p>
        </div>
        <Link className="text-link" to="/">Continue browsing <span>→</span></Link>
      </div>

      {cart.length === 0 ? (
        <section className="store-panel empty-state">
          <span className="empty-icon"><FaBookOpen /></span>
          <h2>Your cart is waiting for a good book.</h2>
          <p>Browse our collection and add your next read here.</p>
          <Link className="store-button" to="/">Explore books</Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Books in your cart">
            {cart.map((item) => (
              <article className="cart-item" key={item._id}>
                <div className="cart-item-cover">
                  {item.productImage?.[0]?.image
                    ? <img src={item.productImage[0].image} alt={item.productName} />
                    : <FaBookOpen aria-hidden="true" />}
                </div>
                <div className="cart-item-info">
                  <h2>{item.productName}</h2>
                  <p>{formatPrice(item.productPrice)}</p>
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      aria-label={`Remove one ${item.productName}`}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      aria-label={`Add one ${item.productName}`}>+</button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <strong>{formatPrice(Number(item.productPrice || 0) * item.quantity)}</strong>
                  <button className="remove-item" onClick={() => removeFromCart(item._id)}>
                    <FaTrash /> Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div><span>Delivery</span><strong className="free-delivery">Free</strong></div>
            <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
            <p>Checkout and payment are completed through the existing product checkout.</p>
            <Link className="store-button" to="/product">Continue to checkout</Link>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart
