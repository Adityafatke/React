import '../Components/Style/Navbar.css';
import { FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <>
    <nav  id='navbar'>
        <h1>Techrel</h1>
        <ul id='nav-list'>
            <li>Home</li>
            <li>About</li>
            <li>Products</li>
            <li>Blog</li>
            <li>Contact</li>
        </ul>
        <div><FaSearch /></div>
    </nav>
    </>
  )
}

export default Navbar