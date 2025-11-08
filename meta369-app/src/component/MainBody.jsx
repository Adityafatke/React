import React from 'react'
import '../styles/MainBody.css'

function MainBody() {
  return (
    <>
    <section id='homepage' >
        <div className='flex h-158.5 justify-around items-center h-130 p-20 '>
        <div >
            <h1 className='text-teal-600 text-6xl font-bold m-2'>AiMeta 369 -</h1>
            <h1 className='text-white text-6xl  font-bold mx-2 my-2'>Pioneering The</h1>
            <h1 className='text-6xl text-teal-600 font-bold mx-2 my-2'>Future Of AI Trading</h1>
             <p className='text-2xl font-sans my-3 mx-2  text-white'>Transform Your Financial Journey with Our Next-Generation AI  <br />Trading Assistant</p>
        <div>
         <button className=' bg-teal-800 px-4 py-2 rounded mx-2 my-1.5  text-white '>Join The Future</button>
         <button className='px-3 py-2 rounded border-2 border-white text-white mx-2.5'>Access Platform</button>

        </div>
        </div>
        <div className='h-100'>
            <img className='h-100 rounded-3xl' src="https://aimeta369.com/assets/home/images/hero-image.jpeg?v=1.2.0" alt="" />
        </div>
        </div>

    </section>
    </>
  )
}

export default MainBody