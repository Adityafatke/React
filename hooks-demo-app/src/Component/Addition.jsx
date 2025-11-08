import React from 'react'
import { useState } from 'react'

export const Addition = () => {
const [Num1,Setnum] = useState();
const [Num,Setnum2] = useState();
const [Res,SetResult] = useState(0);
function GetInput(e)
{
  Setnum(parseInt(e.target.value));
}
function getInput2(e)
{
  Setnum2(parseInt(e.target.value));
}
function result(e)
{
  SetResult(Num+Num1);
}
function Reset()
{
    Setnum('')
    Setnum2('')
    SetResult(0)

}


  return (
    <div className='flex gap-5 mt-5 p-5'>

<input onChange={GetInput} className='outline-2 px-2' type="text" placeholder='Enter A Number 1' value={Num1}/>
<input onChange={getInput2} className='outline-2 px-2' type="text" placeholder='Enter A Number 1' value={Num} />
<button onClick={result} className='outline-2 px-2'>Addition</button>
<button onClick={Reset} className='outline-2 px-2'>Reset</button>

<h1>{Res}</h1>

    </div>
  )
}
