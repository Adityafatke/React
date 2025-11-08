import React from 'react'
import '../style/Navbar.css'

function Navbar() {
  return (
    <>
    <nav id='navbar'>
       <div id='logo-name'>
        <div id='Navlogo'>A</div>
        <h1>Aditya</h1>
        </div> 
        <ul id='nav-list'>
            <li id='homebtn'>Home</li>
            <li>About</li>
            <li>Process</li>
            <li>Portfolio</li>
            <li>Blog</li>
            <li>Services</li>
            <li id='contact-btn'>Contact</li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar