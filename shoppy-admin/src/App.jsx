import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Users from './Pages/Users'
import Category  from './Pages/Category'
import Products from './Pages/Products'
import Sliders from './Pages/Sliders'
import Orders from './Pages/Orders'
import Contacts from './Pages/Contacts'
const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/users' element={<Users/>}/>
          <Route path='/category' element={<Category/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/sliders' element={<Sliders/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/contacts' element={<Contacts/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App