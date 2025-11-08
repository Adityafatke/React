import React from 'react'

export const Task = () => {
    let color;
    let event;
    const GetColor=(e)=>
    {
      color=e.target.value
      event=e;

    }
    const SetColor=()=>
        {
          document.body.style.backgroundColor=color;
          event.target.value='';
          
        }
  return (
    <>
    <div className='mt-5 p-5 text-violet-600'>

    <input className='bg-white outline p-2 font-bold rounded-2xl'  type="text" placeholder='Enter Color Here..!!' onChange={GetColor} />
    <button className='bg-white mx-5 outline p-2 font-bold rounded-2xl' onClick={SetColor}>Click Here</button>
    </div>
    </>
  )
}
