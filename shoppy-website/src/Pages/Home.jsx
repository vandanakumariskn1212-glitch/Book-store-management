import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { FaBookOpen, FaHeart, FaStar } from 'react-icons/fa'
import { useStore } from '../Components/useStore'

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0)
  const [slides, setSlides] = useState([])
  const [loadingSlides, setLoadingSlides] = useState(true)
  const [sliderError, setSliderError] = useState('')
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [productError, setProductError] = useState('')
  const [notice, setNotice] = useState('')
  const { addToCart, addToWishlist, wishlist } = useStore()
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
  const slide = slides[activeSlide]

  useEffect(() => {
    let cancelled = false
    axios.get(`${apiUrl}/api/slider/active`)
      .then((response) => {
        if (!cancelled) setSlides(response.data.sliders || [])
      })
      .catch(() => {
        if (!cancelled) setSliderError('Featured banners could not be loaded.')
      })
      .finally(() => {
        if (!cancelled) setLoadingSlides(false)
      })

    return () => {
      cancelled = true
    }
  }, [apiUrl])

  useEffect(() => {
    if (slides.length < 2) return undefined

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  useEffect(() => {
    axios.get(`${apiUrl}/api/product/get-all`)
      .then((response) => setProducts(response.data.products || []))
      .catch(() => setProductError('Books could not be loaded right now.'))
      .finally(() => setLoadingProducts(false))
  }, [apiUrl])

  const changeSlide = (step) => {
    setActiveSlide((current) => (current + step + slides.length) % slides.length)
  }

  return (
    <main className="store-home">
      <section
        className={`home-slider ${slide ? 'slide-managed' : 'slide-purple'}`}
        aria-label="Featured books"
        style={slide?.image ? {
          backgroundImage: `linear-gradient(90deg, rgba(17, 17, 22, 0.94) 0%, rgba(17, 17, 22, 0.68) 52%, rgba(17, 17, 22, 0.12) 100%), url("${slide.image}")`
        } : undefined}
      >
        <div className="home-slide" key={activeSlide}>
          <div className="home-slide-copy">
            <p className="home-kicker">
              {slide?.subtitle || (loadingSlides ? 'Loading featured banners' : 'Welcome to BookNest')}
            </p>
            <h1>{slide?.title || 'Find your next favorite read.'}</h1>
            <p className="home-slide-text">
              {slide?.description || 'Explore stories, ideas, and books for every kind of reader.'}
            </p>
            {sliderError && <p className="slider-error" role="alert">{sliderError}</p>}
            {slide?.buttonLink ? (
              <a className="store-button" href={slide.buttonLink}>
                {slide.buttonText}
              </a>
            ) : (
              <Link className="store-button" to="/product">Browse books</Link>
            )}
          </div>

          {!slide && (
            <div className="book-art" aria-hidden="true">
              <div className="book-art-circle"></div>
              <div className="book-art-card">
                <span>BOOKNEST BOOKS</span>
                <div className="book-art-icon"><FaBookOpen /></div>
                <strong>READ SOMETHING<br />GREAT</strong>
              </div>
              <div className="book-art-note">Your next favorite is waiting</div>
            </div>
          )}
        </div>

        {slides.length > 1 && (
          <>
            <button className="slider-arrow slider-prev" onClick={() => changeSlide(-1)}
              aria-label="Previous slide">‹</button>
            <button className="slider-arrow slider-next" onClick={() => changeSlide(1)}
              aria-label="Next slide">›</button>

            <div className="slider-dots" aria-label="Choose a slide">
              {slides.map((item, index) => (
                <button key={item._id} className={index === activeSlide ? 'active' : ''}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={index === activeSlide ? 'true' : undefined}></button>
              ))}
            </div>
            <span className="slider-count">0{activeSlide + 1} / 0{slides.length}</span>
          </>
        )}
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="home-kicker">Handpicked for you</p>
            <h2>Featured books</h2>
          </div>
          <Link to="/product" className="text-link">View all books <span>→</span></Link>
        </div>

        {notice && <p className="store-notice" role="status">{notice}</p>}
        {productError && <p className="store-error" role="alert">{productError}</p>}
        {loadingProducts ? (
          <p className="books-loading">Loading books...</p>
        ) : products.length > 0 ? (
          <div className="featured-books">
            {products.slice(0, 4).map((product) => {
              const saved = wishlist.some((item) => item._id === product._id)
              const image = product.productImage?.[0]?.image
              return (
                <article className="featured-book" key={product._id}>
                  <div className="featured-book-cover">
                    {image ? <img src={image} alt={product.productName} /> : (
                      <FaBookOpen className="book-placeholder-icon" aria-hidden="true" />
                    )}
                    <button className={`save-book ${saved ? 'saved' : ''}`}
                      onClick={() => {
                        addToWishlist(product)
                        setNotice(`${product.productName} saved to your wishlist.`)
                      }}
                      aria-label={saved ? 'Saved to wishlist' : 'Add to wishlist'}>
                      <FaHeart />
                    </button>
                  </div>
                  <div className="featured-book-info">
                    <span className="book-label"><FaStar /> Reader pick</span>
                    <h3>{product.productName}</h3>
                    <p>{product.productDescription}</p>
                    <div className="book-buy-row">
                      <strong>₹{Number(product.productPrice || 0).toLocaleString('en-IN')}</strong>
                      <button onClick={() => {
                        addToCart(product)
                        setNotice(`${product.productName} added to your cart.`)
                      }}>Add to cart</button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="books-empty">
            <FaBookOpen aria-hidden="true" />
            <p>No books are available yet. Check back soon.</p>
          </div>
        )}
      </section>

      <section className="home-intro">
        <p className="home-kicker">A little something for every reader</p>
        <h2>Make time for a good read.</h2>
        <p>Discover stories, learn something new, and find books to pass along.</p>
      </section>

      <section className="home-benefits">
        <article className="home-benefit-card">
          <span className="benefit-number">01</span>
          <h3>Stories you remember</h3>
          <p>Find your next page-turner and make reading part of your day.</p>
        </article>
        <article className="home-benefit-card">
          <span className="benefit-number">02</span>
          <h3>Ideas to take with you</h3>
          <p>Explore books that teach, inspire, and help you see things differently.</p>
        </article>
        <article className="home-benefit-card">
          <span className="benefit-number">03</span>
          <h3>Easy to explore</h3>
          <p>Browse the collection and find a book that feels right for you.</p>
        </article>
      </section>

      <section className="home-bottom-cta">
        <div>
          <p className="home-kicker">Your next read is just a click away</p>
          <h2>Ready to find your next book?</h2>
        </div>
        <Link className="store-button" to="/product">Shop all books</Link>
      </section>
    </main>
  )
}

export default Home
