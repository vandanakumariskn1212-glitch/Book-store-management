import { useEffect, useState } from 'react'
import './DashboardLayout.css'

import { IoCloseSharp, IoMenu } from "react-icons/io5";
import { RiAccountCircleFill, RiLogoutBoxLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import {
  MdDashboard,
  MdInventory2,
  MdShoppingBag,
  MdPeople,
  MdContactMail,
  MdViewCarousel
} from "react-icons/md";

import { NavLink } from 'react-router-dom';
import axios from 'axios';

const DashboardLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] = useState(true)
  

  useEffect(() => {
    if(!localStorage.getItem('token')){
      window.location.href = '/'
    }
  }, [])

  
  





  const handleLogout = async() => {
    try {
      const res = await axios.get('http://localhost:3000/api/user/logout',{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      if(res.data.success){
        localStorage.removeItem('token')
        window.location.href = '/'
      }
      
    } catch (error) {
      window.alert(error.response?.data?.message || 'Logout failed. Please try again.')
    }
  }

  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <MdDashboard /> },
    { path: '/category', name: 'Category', icon: <MdInventory2 /> },
    { path: '/products', name: 'Products', icon: <MdInventory2 /> },
    { path: '/sliders', name: 'Sliders', icon: <MdViewCarousel /> },
    { path: '/orders', name: 'Orders', icon: <MdShoppingBag /> },
    { path: '/users', name: 'Users', icon: <MdPeople /> },
    { path: '/contacts', name: 'Contacts', icon: <MdContactMail /> }
  ]

  return (
    <div className={`dashboardLayout-outer ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className="dashboardLayout-sidebar">

        <div className="sidebar-top">
          <div className="sidebar-logo">
            <div className="logo-icon">D</div>
            <h2>Dashboard</h2>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <IoCloseSharp />
          </button>
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <ul>
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `navLink ${isActive ? 'active' : ''}`
                  }
                  onClick={() => {
                    if (window.innerWidth <= 768) {
                      setSidebarOpen(false)
                    }
                  }}
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

        </div>

        <div className="sidebar-bottom">
          <button onClick={handleLogout}>
            <RiLogoutBoxLine />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* Main Section */}
      <main className="dashboardLayout-main">

        {/* Header */}
        <header className="dashboardLayout-header">

          <div className="header-first">

            <button
              className="sidebar-toggle-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <IoCloseSharp /> : <IoMenu />}
            </button>

            <div className="header-welcome">
              <h2>Welcome Back, Admin!</h2>
              <p>Here's what's happening with your store today.</p>
            </div>

          </div>
          <div className="dashboardLayoutAdmin">
            <RiAccountCircleFill className="admin-icon" />
            
            <div className="admin-details">
              <span>Admin</span>
              <small>Administrator</small>
            </div>

            <IoIosArrowDown className="admin-arrow" />
          </div>

        </header>

        {/* Page Content */}
        <section className="dashboardLayout-content">
          {children}
        </section>

      </main>

    </div>
  )
}

export default DashboardLayout
