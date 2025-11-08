import React from 'react'

function Footer() {
  return (
    <>
     <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3>About Us</h3>
          <p>We build modern web solutions and provide tutorials.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <a href="#">🌐 Facebook</a><br />
          <a href="#">🐦 Twitter</a><br />
          <a href="#">📸 Instagram</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} My Website | All Rights Reserved</p>
      </div>
    </footer>
  
    </>
  )
}

export default Footer