import React from 'react'

function WebDiv({title,description, icon,link})
 {
  return (
    <><div className="flex flex-col  m-5 text-center hover:text-white hover:scale-105  items-center w-60 h-60 rounded-3xl mx-5 shadow-2xl hover:bg-blue-400">
<div>
  </div>
  <h1 className='text-4xl'>{icon}</h1>
          <h1 className="px-6 py-2  font-extrabold">{title}</h1>
          <h1>{description}</h1>
          <h1 className='font-bold text-blue-400'>{link}</h1>
        </div>
        <div>
      </div>
    
    </>

  
)
}

export default WebDiv