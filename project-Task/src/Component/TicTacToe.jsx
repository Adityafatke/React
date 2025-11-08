import React from 'react'
import { useState } from 'react'

const TicTacToe = () => {

   const[arr,setarr]=useState([null,null,null,null,null,null,null,null,null,])
   const [IsXturn,setXturn]=useState(true)
   const[Winner,setWinner]=useState(null)


    const HandleClick=(index)=>{
  
        console.log("clicked on",index)
        if(arr[index])return
        const temparr=[...arr]

        if(IsXturn)
        {
            temparr[index]='X';
            
        }else{
            temparr[index]='O'

        }
        setarr(temparr)
        if(
        
            (arr[0]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[3]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[6]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[0]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[1]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[2]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[0]&& arr[0] == arr[1] && arr[1]== arr[2]) ||
            (arr[2]&& arr[0] == arr[1] && arr[1]== arr[2]) )
            {
           setWinner(IsXturn?'X':'O')
            }
            setWinner(!IsXturn)
        






    }

  return (
    <div className='flex  justify-center items-center h-[100vh]'>
    <div className='flex w-[30%] flex-wrap justify-center border border-gray-500 items-center  gap-2 '>
      {
        arr.map(()=>{
        return <div className='h-30 w-30 bg-gray-400' onClick={()=>HandleClick(1)}></div>

        })
      }
    </div>
        </div>

  )
}

export default TicTacToe