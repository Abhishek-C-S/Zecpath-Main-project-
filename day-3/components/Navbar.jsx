import React from 'react'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">

        <div className="logo">ZECPATH</div>

        <div className="nav-links">
          <a className="nav-item">Home</a>
          <a className="nav-item">Sighnup</a>
          <a className="nav-item">Messages</a>
          <a className="nav-item">Contact Us</a>
          <a className="nav-item">profile</a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
