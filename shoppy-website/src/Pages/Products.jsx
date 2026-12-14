import { useState, useEffect } from 'react';
import axios from 'axios';
import { useStore } from '../Components/useStore';
import './CSS/Products.css';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  quantity: 1
};

const Products = () => {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('Loading...');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOption, setSortOption] = useState('');
  const { addToCart } = useStore();

  const api_url = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  const categories = [...products.reduce((categoryMap, product) => {
    const category = product.productCategory;
    const id = category?._id || 'uncategorized';
    const item = categoryMap.get(id) || {
      _id: id,
      categoryName: category?.categoryName || 'Other books',
      count: 0
    };
    item.count += 1;
    categoryMap.set(id, item);
    return categoryMap;
  }, new Map()).values()];
  const filteredProducts = products
    .filter((product) => {
      const search = searchTerm.trim().toLowerCase();
      const matchesSearch = !search ||
        product.productName?.toLowerCase().includes(search) ||
        product.productDescription?.toLowerCase().includes(search);
      const categoryId = product.productCategory?._id || 'uncategorized';
      const matchesCategory = !selectedCategory || categoryId === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((first, second) => {
      if (sortOption === 'low-to-high') {
        return Number(first.productPrice) - Number(second.productPrice);
      }
      if (sortOption === 'high-to-low') {
        return Number(second.productPrice) - Number(first.productPrice);
      }
      if (sortOption === 'title') {
        return (first.productName || '').localeCompare(second.productName || '');
      }
      return 0;
    });

  useEffect(() => {
    let cancelled = false;
    axios.get(`${api_url}/api/product/get-all`)
      .then((res) => {
        if (cancelled) return;
        const list = res.data.products || [];
        setProducts(list);
        setMessage(list.length ? '' : 'No books are available yet. Check back soon.');
      })
      .catch((error) => {
        if (cancelled) return;
        setMessage(error.response?.data?.message || error.message);
      });

    return () => {
      cancelled = true;
    };
  }, [api_url]);

  // Buy Now Button
  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setFormData(emptyForm);
    setShowModal(true);
  };

  // Form Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Place Order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!window.Razorpay) {
      alert('Razorpay script load nahi hui');
      return;
    }

    try {
      const res = await axios.post(`${api_url}/api/order/create`, {
        productId: selectedProduct._id,
        ...formData,
        quantity: Number(formData.quantity)
      });

      const { key, order } = res.data;

      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: 'MY Store',
        description: 'Order payment',
        order_id: order.id,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        handler: async (response) => {
          try {
            const verifyRes = await axios.post(`${api_url}/api/order/verify`, response);
            alert(verifyRes.data.message);
          } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || 'Payment verify nahi hua');
          }
        }
      };

      const payment = new window.Razorpay(options);
      payment.open();
      setShowModal(false);
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="product-page">

      <header className="bookshop-heading">
        <p>Find your next favorite read</p>
        <h1>Books for every reader</h1>
      </header>
      {message && <p className="product-message">{message}</p>}

      {categories.length > 0 && (
        <div className="category-overview" aria-label="Book categories">
          {categories.map((category) => (
            <button
              className={`category-count-card ${selectedCategory === category._id ? 'active' : ''}`}
              key={category._id}
              onClick={() => setSelectedCategory(category._id)}
            >
              <strong>{category.categoryName}</strong>
              <span>{category.count} {category.count === 1 ? 'book' : 'books'}</span>
            </button>
          ))}
        </div>
      )}

      <div className="book-toolbar">
        <div className="category-chips" aria-label="Filter by category">
          <button
            className={!selectedCategory ? 'active' : ''}
            onClick={() => setSelectedCategory('')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              className={selectedCategory === category._id ? 'active' : ''}
              key={category._id}
              onClick={() => setSelectedCategory(category._id)}
            >
              {category.categoryName}
            </button>
          ))}
        </div>
        <label className="book-search">
          <span className="visually-hidden">Search books</span>
          <input
            type="search"
            placeholder="Search books"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>
        <label className="book-sort">
          <span className="visually-hidden">Sort books</span>
          <select value={sortOption} onChange={(event) => setSortOption(event.target.value)}>
            <option value="">Featured</option>
            <option value="low-to-high">Price: low to high</option>
            <option value="high-to-low">Price: high to low</option>
            <option value="title">Title: A to Z</option>
          </select>
        </label>
      </div>

      <h2 className="books-section-title">
        {categories.find((category) => category._id === selectedCategory)?.categoryName || 'All books'}
      </h2>
      <div className="product-container">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product._id}>
            <div className="book-cover">
              {product.productImage?.[0]?.image ? (
                <img src={product.productImage[0].image} alt={product.productName} />
              ) : (
                <div className="book-cover-placeholder">
                  <strong>{product.productName}</strong>
                  <span>{product.productCategory?.categoryName || 'BookNest'}</span>
                </div>
              )}
            </div>
            <h3>{product.productName}</h3>
            <p>{product.productDescription}</p>
            <div className="book-card-meta">
              <strong>₹{Number(product.productPrice || 0).toLocaleString('en-IN')}</strong>
              <span>{product.productCategory?.categoryName || 'Other books'}</span>
            </div>
            <button className="add-to-cart-button" onClick={() => {
              addToCart(product);
            }}>
              Add to cart
            </button>
            <button className="buy-now-button" onClick={() => handleBuyNow(product)}>
              Buy now
            </button>
          </article>
        ))}
      </div>
      {!message && filteredProducts.length === 0 && (
        <p className="product-message">No books match your search.</p>
      )}

      {/* Order Modal */}

      {showModal && selectedProduct && (

        <div className="modal-overlay">

          <div className="order-modal">

            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2>Place Your Order</h2>

            <h3>{selectedProduct.productName}</h3>

            <p>Price: ₹{selectedProduct.productPrice}</p>

            <form onSubmit={handlePlaceOrder}>

              <input
                type="text"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <textarea
                name="address"
                placeholder="Enter Your Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <label>Quantity</label>

              <input
                type="number"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                required
              />

              <h3>
                Total Amount: ₹
                {Number(selectedProduct.productPrice) *
                  Number(formData.quantity)}
              </h3>

              <button type="submit">
                Place Order
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default Products;