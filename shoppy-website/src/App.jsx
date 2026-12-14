import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Products from './Pages/Products'
import Cart from './Pages/Cart'
import Orders from './Pages/Orders'
import Profile from './Pages/Profile'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Wishlist from './Pages/Wishlist'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { StoreProvider } from './Components/StoreContext'
import './Pages/CSS/StorePages.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
const App = () => {
  return (
    <>
      <Router>
        <StoreProvider>
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/wishlist' element={<Wishlist />} />
            <Route path='/product' element={<Products />} />
          </Routes>
          <Footer />
          <ToastContainer position="top-right" autoClose={3000} /> 
        </StoreProvider>
      </Router>
    
    </>
  )
}



export default App