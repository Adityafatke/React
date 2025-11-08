import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <>
    
    <nav className='h-25 bg-gray-600'>

        <ul className='flex justify-center gap-15'>
        <li><Link to="/Rcb"><img className='h-25 rounded-full' src="https://i.pinimg.com/736x/e5/8f/b0/e58fb0dc39ac13dc7719716e46a2ed35.jpg" alt="" /></Link></li>
        <li><Link to="/Kkr"><img className='h-25 rounded-full' src="https://i.pinimg.com/736x/d0/84/bb/d084bbf738261c1bdf62f4405ecf126f.jpg" alt="" /></Link></li>
        <li><Link to="/Csk"><img className='h-25 rounded-full w-25' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuyTTQEGJe3Z3mkW-xlbXpOIdeoYxqLQwniQ&s" alt="" /></Link></li>
        <li><Link to="Rr"><img className='h-25 rounded-full w-25' src="https://static.toiimg.com/thumb/msid-77990255,width-1280,height-720,imgsize-66937,resizemode-6,overlay-toi_sw,pt-32,y_pad-40/photo.jpg" alt="" /></Link></li>
        <li><Link to="Mi" ><img className='h-25 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-p6b9iBKqIvYQ1lARFUJ41dPJELrir8KIcA&s" alt="" /></Link></li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar