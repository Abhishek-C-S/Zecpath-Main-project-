import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <div>
      <footer className='footer'>
        <div className="footer-links">
          <a href="/contact us">Contact us</a>
          <a href="/recently hired">Recently Hired</a>
          <a href="top companies">Top companies</a>
          <a href="/About">About</a>
        </div>
        <p className="footer-copyright">
          © 2026 ZECPATH. All rights reserved.
        </p>

      </footer>
    </div>
  )
}

export default Footer