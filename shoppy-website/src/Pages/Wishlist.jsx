import { Link } from 'react-router-dom'
import { FaBookOpen, FaHeart, FaTrash } from 'react-icons/fa'
import { useStore } from '../Components/useStore'

const Wishlist = () => {
  const { wishlist, addToCart, removeFromWishlist } = useStore()

  return (
    <main className="store-page">
      <div className="store-page-heading">
        <div>
          <p className="home-kicker">Saved for later</p>
          <h1>My wishlist</h1>
          <p>{wishlist.length} {wishlist.length === 1 ? 'book' : 'books'} saved</p>
        </div>
        <Link className="text-link" to="/">Find more books <span>→</span></Link>
      </div>

      {wishlist.length === 0 ? (
        <section className="store-panel empty-state">
          <span className="empty-icon"><FaHeart /></span>
          <h2>Your wishlist is ready for inspiration.</h2>
          <p>Save books you love and come back to them anytime.</p>
          <Link className="store-button" to="/">Explore books</Link>
        </section>
      ) : (
        <section className="wishlist-grid">
          {wishlist.map((book) => (
            <article className="wishlist-card" key={book._id}>
              <div className="wishlist-cover">
                {book.productImage?.[0]?.image
                  ? <img src={book.productImage[0].image} alt={book.productName} />
                  : <FaBookOpen aria-hidden="true" />}
              </div>
              <div className="wishlist-info">
                <h2>{book.productName}</h2>
                <p>₹{Number(book.productPrice || 0).toLocaleString('en-IN')}</p>
                <div className="wishlist-actions">
                  <button className="store-button" onClick={() => addToCart(book)}>Add to cart</button>
                  <button className="remove-item" onClick={() => removeFromWishlist(book._id)}>
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default Wishlist
