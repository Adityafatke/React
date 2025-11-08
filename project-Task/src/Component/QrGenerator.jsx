import React from 'react'
import { useState } from 'react'
import QRCode from 'react-qr-code';
import { FaDownload } from "react-icons/fa6";


const QrGenerator = () => {
    const [userInput,setInput]=useState("");
    console.log(userInput);
    
    const[finalinput,setFinalInput]=useState("");
    const HandleGenerate=()=>{

        setFinalInput(userInput)
    }

    const HandleReset=()=>{

        setInput("")
        setFinalInput("")

    }
    

  return (
        <>
      <div className='flex flex-col justify-center items-center p-5'>
        <h1 className='text-3xl font-bold text-blue-500 m-2'>QR Code Generator</h1>
        <input onChange={(e)=>setInput(e.target.value)} type="text" placeholder='Enter Text Here..!! ' className='p-2 border border-blue-500 w-1/3 rounded-2xl h-10' />
       <div className='flex gap-5 mt-2'>
        <button onClick={HandleGenerate} className='border border-e-black bg-blue-500 p-1 px-3 text-white rounded-2xl font-bold p-2'>Generate</button>
        <button onClick={HandleReset}  className='border border-e-black bg-gray-500 p-1 px-3 text-white-400 rounded-2xl font-bold p-2 '>Reset</button>
        </div> 
    </div>
    {
        finalinput.length>0&&<div className='flex flex-col justify-center items-center'>
            <QRCode value={finalinput} className='border border-blue-500'/>
            <button className='bg-gray-700 rounded-2xl flex gap-2 p-3 mt-5 w-30 font-bold text-white'>{<FaDownload />}Download</button>
        </div>
    }
    </>
)
}

export default QrGenerator