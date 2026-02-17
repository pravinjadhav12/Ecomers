import React from 'react'
import { NavLink,Link } from 'react-router-dom'
import { useTheme } from './Theme/ThemeContent'


function Navbar() {


  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'
  return (
<nav
  className={`navbar navbar-expand-lg ${
    isDark ? 'navbar-dark bg-dark' : 'navbar-light bg-light'
  }`}
>
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Navbar</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
        Home
      </NavLink>

      <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
        Products
      </NavLink>
      <NavLink to="/Cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
      Cart
      </NavLink>
      <NavLink to="/checkout" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
      Checkout
      </NavLink>



      </ul>
      <button
            className={`btn btn-${isDark ? 'light' : 'dark'} ms-auto`}
            onClick={toggleTheme}
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
    </div>
  </div>
</nav>
  )
}

export default Navbar