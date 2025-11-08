import React from 'react'

export const Event = () => {
     const fn=(data)=>{
        alert(data)
    }
    const fn2=()=>{
        alert('Mc sir (●◡●)')
    }

const Mousenter=()=>
{
  console.log("Mouse enter on text");
  
}

function ChangeEventtriger(e)
{
  console.log(e.target.value);
  
}
function ChangeColor(e)
{
  console.log(e.target.value);
  document.body.style.backgroundColor=e.target.value;

  
}
function ChangeTextColor(x)
{
  console.log(x.target.value);
  document.body.style.color=x.target.value;


  
}
function CommonStyle(ev)
{
  let type=ev.target.name
  if(type=='bg')
  {
    document.body.style.backgroundColor=ev.target.value
  }
  else
  {
    document.body.style.color=ev.target.value
  }

}
    
 
  return (
    <>   
        <h1 onMouseEnter={Mousenter}> Welcome to events Heading</h1>
<br />
        <input className='border' type="text" placeholder='Enter text here..!!' onChange={ChangeEventtriger} />
        <input className='border' type="color" name='bg' placeholder='Enter Bg Color here..!!' onChange={CommonStyle} />
        <input className='border' type="color" name='textclr' placeholder='Enter text Color here..!!' onChange={CommonStyle} />
        
         {/* <button onClick={()=>fn("Abhijit")} className='bg-amber-600 h-15 p-5 m-2 rounded-2xl'>Click Me </button> */}
        {/* <button onClick={fn2} className='bg-amber-600 h-15 p-5 m-2 rounded-2xl'>Click Me 2nd </button> */}
   
    </>
  )
}
