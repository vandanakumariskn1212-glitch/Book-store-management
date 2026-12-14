import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBookOpen, FaHeart, FaShoppingCart } from 'react-icons/fa'
import { useStore } from './useStore'
import './CSS/Header.css'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = useLocation().pathname
  const token = sessionStorage.getItem('token')
  const { cartCount, wishlist } = useStore()

  const isActive = (path) => currentPath === path
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon"><FaBookOpen aria-hidden="true" /></span>
          <span className="logo-name">BookNest<small>BOOKS & MORE</small></span>
        </Link>

        <nav id="primary-navigation" className={`nav-menu ${menuOpen ? 'active' : ''}`}
          aria-label="Main navigation">
          <div className="nav-links">
            <Link to="/" className={isActive('/') ? 'active' : ''}
              aria-current={isActive('/') ? 'page' : undefined} onClick={closeMenu}>Home</Link>
            <Link to="/product" className={isActive('/product') ? 'active' : ''}
              aria-current={isActive('/product') ? 'page' : undefined} onClick={closeMenu}>Books</Link>
            <Link to="/about" className={isActive('/about') ? 'active' : ''}
              aria-current={isActive('/about') ? 'page' : undefined} onClick={closeMenu}>About</Link>
            <Link to="/contact" className={isActive('/contact') ? 'active' : ''}
              aria-current={isActive('/contact') ? 'page' : undefined} onClick={closeMenu}>Contact</Link>
            <Link to="/orders" className={isActive('/orders') ? 'active' : ''}
              aria-current={isActive('/orders') ? 'page' : undefined} onClick={closeMenu}>Orders</Link>
          </div>

          <div className="nav-actions">
            <Link to="/wishlist" className={`wishlist-btn ${isActive('/wishlist') ? 'active' : ''}`}
              onClick={closeMenu}
              aria-label={`Wishlist, ${wishlist.length} saved books`}>
              <FaHeart />
              <span>Wishlist</span>
              <span className="nav-count">{wishlist.length}</span>
            </Link>
            <Link to="/cart" className={`cart-btn ${isActive('/cart') ? 'active' : ''}`}
              onClick={closeMenu}
              aria-label={`Cart, ${cartCount} books`}>
              <FaShoppingCart />
              <span>Cart</span>
              <span className="nav-count">{cartCount}</span>
            </Link>
          </div>

          <div className="nav-account">
            {token ? (
              <Link to="/profile" className={`profile-btn ${isActive('/profile') ? 'active' : ''}`}
                onClick={closeMenu}>
                Profile
              </Link>
            ) : (
              <>
                <Link to="/login" className="login-btn" onClick={closeMenu}>Login</Link>
                <Link to="/signup" className="signup-btn" onClick={closeMenu}>Sign up</Link>
              </>
            )}
          </div>
        </nav>

        <button type="button" className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen} aria-controls="primary-navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header
